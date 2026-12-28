/** The glow behind the hero and the project row: three soft bands drifting on a tiny canvas that is stretched over the screen.
    As full-size gradients the bands took hundreds of megabytes on a large retina display, enough for other parts of the page to vanish. */

const WIDTH = 320;

type Colour = [red: number, green: number, blue: number, alpha: number];

/** One gradient band. Box, offsets and stops are shares of the screen, as in CSS, and it sways between `from` and `to`. */
interface Band {
    angle: number;
    seconds: number;
    from: [x: number, y: number, turn: number];
    to: [x: number, y: number, turn: number];
}
const BANDS: Band[] = [
    { angle: 108, seconds: 46, from: [-0.14, -0.04, -8], to: [0.16, 0.08, 6] },
    { angle: 246, seconds: 61, from: [0.12, -0.09, 7], to: [-0.16, 0.05, -5] },
    { angle: 168, seconds: 37, from: [-0.08, 0.11, 4], to: [0.18, -0.07, -7] },
];
const HERO = {
    box: { left: -0.4, top: 0.2, width: 1.8, height: 1.15 },
    stops: [[0.32, 0.44, 0.51, 0.63], [0.3, 0.43, 0.52, 0.66], [0.36, 0.47, 0.56, 0.7]],
};
const ROW = {
    box: { left: -0.3, top: -0.4, width: 1.6, height: 1.8 },
    stops: [[0.3, 0.43, 0.51, 0.64], [0.28, 0.42, 0.52, 0.67], [0.32, 0.46, 0.56, 0.72]],
};

const radians = (degrees: number) => (degrees * Math.PI) / 180;
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const css = ([red, green, blue, alpha]: Colour, share = 1) => `rgba(${red}, ${green}, ${blue}, ${alpha * share})`;

type Lab = [lightness: number, a: number, b: number];

/** The hue of a card's colour at the theme's lightness and chroma, so navy and pale pink make equally soft tints. */
const tint = ([red, green, blue]: Colour, lightness: number, [least, most]: number[]): Lab => {
    const [r, g, b] = [red, green, blue].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const labA = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const labB = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    const chroma = Math.hypot(labA, labB) || 1;
    const scale = clamp(chroma, least, most) / chroma;
    return [lightness, labA * scale, labB * scale];
};
const blend = (from: Lab, to: Lab, amount: number): Colour => {
    const [L, a, b] = from.map((value, i) => mix(value, to[i], amount));
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const channel = (v: number) => Math.round(255 * clamp(v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
    return [
        channel(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
        channel(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
        channel(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
        1,
    ];
};

export interface Aurora {
    /** Draws the bands where they are at this moment. The row's take the colours of the cards on either side of `pan`. */
    paint: (time: number, pan?: number) => void;
    stop: () => void;
}

/** `mounts` are the top and bottom colours of each project card. Without them the bands are the hero's, always warm. */
export const createAurora = (canvas: HTMLCanvasElement, mounts?: [string, string][]): Aurora => {
    const context = canvas.getContext("2d", { alpha: false })!;
    const { box, stops } = mounts ? ROW : HERO;
    let height = 0;
    let last: [number, number | undefined] = [0, 0];
    let page: Colour;
    let warm: Colour[] = [];
    let washes: Lab[][] = [];

    /** Reads any CSS colour by letting the canvas parse it. */
    const parse = (colour: string): Colour => {
        context.fillStyle = colour;
        const value = String(context.fillStyle);
        if (value[0] === "#") return [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16)).concat(1) as Colour;
        return value.match(/[\d.]+/g)!.map(Number) as Colour;
    };
    const readTheme = () => {
        const style = getComputedStyle(document.documentElement);
        const token = (name: string) => style.getPropertyValue(`--${name}`).trim();
        page = parse(token("page"));
        warm = ["orange", "rose", "amber", "red"].map((name) => parse(token(`aurora-${name}`)));
        const lightness = Number(token("wash-light"));
        const range = token("wash-chroma").split(",").map(Number).filter((value) => !Number.isNaN(value));
        washes = (mounts ?? []).map((mount) => mount.map((colour) => tint(parse(colour), lightness, range)));
    };

    const coloursAt = (pan: number): [Colour, number][][] => {
        if (!mounts) {
            const [orange, rose, amber, red] = warm;
            return [[[orange, 0.6], [rose, 0.6]], [[amber, 0.6], [red, 0.6]], [[rose, 0.6], [orange, 0.6]]];
        }
        const here = Math.min(washes.length - 2, Math.floor(pan));
        const between = pan - here;
        // One colour changes ahead of the other, so there is always a clear one while the other passes through grey.
        const a = blend(washes[here][0], washes[here + 1][0], clamp(between * 1.7));
        const b = blend(washes[here][1], washes[here + 1][1], clamp(between * 1.7 - 0.7));
        return [[[b, 0.4], [a, 0.3]], [[a, 0.42], [b, 0.2]], [[a, 0.4], [b, 0.24]]];
    };

    const paint = (time: number, pan?: number) => {
        last = [time, pan];
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.fillStyle = css(page);
        context.fillRect(0, 0, WIDTH, height);

        const colours = coloursAt(pan ?? 0);
        const w = box.width * WIDTH;
        const h = box.height * height;
        BANDS.forEach(({ angle, seconds, from, to }, i) => {
            const sway = (1 - Math.cos((time / 1000 / seconds) * Math.PI)) / 2;
            const [x, y, turn] = from.map((value, axis) => mix(value, to[axis], sway));
            context.setTransform(1, 0, 0, 1, box.left * WIDTH + w * (0.5 + x), box.top * height + h * (0.5 + y));
            context.rotate(radians(turn));
            // The same line a CSS gradient runs along at this angle.
            const sin = Math.sin(radians(angle));
            const cos = Math.cos(radians(angle));
            const reach = (Math.abs(w * sin) + Math.abs(h * cos)) / 2;
            const band = context.createLinearGradient(-sin * reach, cos * reach, sin * reach, -cos * reach);
            const [[first, firstShare], [second, secondShare]] = colours[i];
            const [start, one, two, end] = stops[i];
            band.addColorStop(start, css(first, 0));
            band.addColorStop(one, css(first, firstShare));
            band.addColorStop(two, css(second, secondShare));
            band.addColorStop(end, css(second, 0));
            context.fillStyle = band;
            context.fillRect(-w / 2, -h / 2, w, h);
        });

        // The page colour closes in: from above in the hero, and all around the row.
        let veil: CanvasGradient;
        if (mounts) {
            context.setTransform(WIDTH * 0.62, 0, 0, height * 0.56, WIDTH / 2, height * 0.46);
            veil = context.createRadialGradient(0, 0, 0, 0, 0, 1);
            veil.addColorStop(0.3, css(page, 0));
            veil.addColorStop(0.66, css(page, 0.5));
            veil.addColorStop(1, css(page));
            context.fillStyle = veil;
            context.fillRect(-2, -2, 4, 4);
        } else {
            context.setTransform(1, 0, 0, 1, 0, 0);
            veil = context.createLinearGradient(0, 0, 0, height);
            veil.addColorStop(0.64, css(page));
            veil.addColorStop(0.86, css(page, 0));
            context.fillStyle = veil;
            context.fillRect(0, 0, WIDTH, height);
        }
    };

    const resize = () => {
        const { clientWidth, clientHeight } = canvas;
        height = Math.round((WIDTH * clientHeight) / Math.max(1, clientWidth));
        canvas.width = WIDTH;
        canvas.height = height;
        paint(...last);
    };
    readTheme();
    resize();
    const resized = new ResizeObserver(resize);
    resized.observe(canvas);
    // Straight away, so the new theme already has its own glow when it opens over the old one.
    const themed = new MutationObserver(() => {
        readTheme();
        paint(...last);
    });
    themed.observe(document.documentElement, { attributeFilter: ["data-theme", "data-palette"] });

    return {
        paint,
        stop: () => {
            resized.disconnect();
            themed.disconnect();
        },
    };
};
