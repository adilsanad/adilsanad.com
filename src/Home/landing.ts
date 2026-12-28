/**
 * Motion for the landing page. React renders the markup once and this moves it, because
 * every tile changes on every frame and that would be wasted work as React state.
 */
import { JOB_TITLES, PROJECTS } from "./content";
import { stepThroughRow } from "./rowSteps";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smooth = (t: number) => t * t * (3 - 2 * t);

/** The row sits this many screens below the top of the page, and pins when it gets there. */
const ROW_AT = 1.12;
/** Scrolling from the first project to the last, in screens. The height of .track in landing.css allows for it. */
const ROW_SCROLL = 4.4;
/** How quickly the tiles catch up with the page: close behind in the hero, a slower glide between cards. */
const FOLLOW = 22;
const GLIDE = 8.5;
/** Degrees each gear turns for every degree the title wheel does, from the glass outwards. Neighbours turn opposite ways. */
const GEARS = [-0.09, 0.17, -0.3];

/** The glass while it is a loader: its size as the first and last files arrive, and how fast it spins in degrees a second. */
const LOADER_SIZE = [0.26, 0.36];
const LOADER_SPIN = 100;
const IDLE_SPIN = 0.6;
/** The spring that opens the glass into the hero. It pulls in a little first, then swells past full size and settles. */
const SPRING = { stiffness: 58, damping: 8.6, pull: -2 };

export interface Landing {
    /** Tells the loader how much has arrived, from 0 to 1. */
    progress: (share: number) => void;
    /** Opens the loader into the page. */
    open: () => void;
    stop: () => void;
}

interface Spot {
    /** Centre, as a share of the screen. */
    x: number;
    y: number;
    width: number;
    /** Tilt in degrees. */
    tilt: number;
    /** 0 floats between the two outer gears, 1 in front of both. */
    level: 0 | 1;
    /** The corner of the tile its label lines up with. */
    label: "top left" | "top right" | "bottom left" | "bottom right";
}

/** How strongly tiles at each level follow the pointer. Nearer ones move more. */
const DEPTH = [0.7, 1.35];
/** The spring that raises a floating tile under the pointer, and how far it goes: pixels up, and extra size. */
const LIFT = { stiffness: 260, damping: 21, rise: 12, grow: 0.09 };

// Where the first five projects float. Listed left to right, so their paths down to the row don't cross.
const WIDE: Spot[] = [
    { x: 0.135, y: 0.33, width: 0.245, tilt: -7, level: 1, label: "bottom left" },
    { x: 0.195, y: 0.8, width: 0.19, tilt: 4, level: 0, label: "bottom left" },
    { x: 0.715, y: 0.9, width: 0.185, tilt: -5, level: 0, label: "top right" },
    { x: 0.79, y: 0.21, width: 0.175, tilt: 6, level: 0, label: "bottom right" },
    { x: 0.88, y: 0.575, width: 0.235, tilt: -4, level: 1, label: "top right" },
];
const TALL: Spot[] = [
    { x: 0.24, y: 0.215, width: 0.44, tilt: -6, level: 1, label: "top right" },
    { x: 0.13, y: 0.795, width: 0.38, tilt: -7, level: 0, label: "bottom right" },
    { x: 0.47, y: 0.9, width: 0.34, tilt: 4, level: 0, label: "bottom left" },
    { x: 0.84, y: 0.235, width: 0.37, tilt: 7, level: 0, label: "top left" },
    { x: 0.81, y: 0.81, width: 0.45, tilt: -4, level: 1, label: "bottom left" },
];

/** The wheel of job titles, and the glass that grows and shrinks to fit the active one. */
const createTitleWheel = (root: HTMLElement, still: boolean) => {
    const button = root.querySelector<HTMLElement>(".wheel")!;
    const drum = root.querySelector<HTMLElement>(".drum")!;
    const glass = root.querySelector<HTMLElement>(".glass")!;
    const blurb = root.querySelector<HTMLElement>(".blurb")!;
    const faces = [...drum.children] as HTMLElement[];
    const count = JOB_TITLES.length;
    const step = 360 / count;

    let angle = 0;
    let turn: { from: number; to: number; start: number } | null = null;
    let nextTurn = performance.now() + 3400;
    let radius = 0;
    let widths: number[] = [];

    const active = () => Math.round((turn ? turn.to : angle) / step) % count;

    const draw = () => {
        drum.style.transform = `translateZ(${-radius}px) rotateX(${angle}deg)`;
        faces.forEach((face, i) => {
            const facing = Math.cos(((angle - i * step) * Math.PI) / 180);
            face.style.opacity = String(facing <= 0 ? 0 : facing ** 2.6);
        });
    };

    // The glass and the fade both follow the width of the active title, on a spring.
    let smallest = 1;
    let width = 0;
    let speed = 0;
    let applied = 0;
    let lastTime = 0;

    const applyWidth = () => {
        if (Math.abs(width - applied) < 0.05) return;
        applied = width;
        const min = Math.min(...widths);
        const max = Math.max(...widths);
        glass.style.scale = mix(smallest, 1.03, (width - min) / (max - min || 1)).toFixed(4);
        button.style.setProperty("--half", `${(width / 2).toFixed(1)}px`);
    };

    const settle = () => {
        // The smallest the glass can go while the blurb still fits inside it.
        const outer = glass.getBoundingClientRect();
        const inner = blurb.getBoundingClientRect();
        const below = inner.bottom - outer.top - outer.height / 2;
        smallest = clamp((Math.hypot(inner.width / 2, below) + 12) / ((glass.offsetWidth / 2) * 0.93), 0.84, 0.93);
        width = widths[active()];
        speed = applied = 0;
        applyWidth();
    };

    const measure = () => {
        const size = parseFloat(getComputedStyle(button).fontSize);
        radius = (size * 1.18) / 2 / Math.tan(Math.PI / count);
        faces.forEach((face, i) => {
            face.style.transform = `rotateX(${-i * step}deg) translateZ(${radius}px)`;
        });
        widths = faces.map((face) => (face.firstElementChild as HTMLElement).offsetWidth);
        button.style.width = `${Math.min(document.documentElement.clientWidth - 32, Math.max(...widths) + radius * 0.9)}px`;
        draw();
        settle();
    };

    const advance = (time: number) => {
        if (turn) return;
        const to = angle + step;
        if (still) {
            angle = to % 360;
            draw();
            settle();
            return;
        }
        turn = { from: angle, to, start: time };
    };

    const tick = (time: number) => {
        const dt = Math.min(0.04, (time - lastTime) / 1000);
        lastTime = time;
        speed += ((widths[active()] - width) * 60 - speed * 14) * dt;
        width += speed * dt;
        applyWidth();

        if (!turn) {
            if (time > nextTurn && window.scrollY < window.innerHeight * 0.5) advance(time);
            return;
        }
        // Go slightly past the title, then click back onto it.
        const progress = (time - turn.start) / 750;
        const past = turn.to + 2.5;
        angle = progress < 0.8 ? mix(turn.from, past, 1 - (1 - progress / 0.8) ** 3.4) : mix(past, turn.to, smooth(clamp((progress - 0.8) / 0.2)));
        if (progress >= 1) {
            angle = turn.to % 360;
            turn = null;
            nextTurn = time + 1300;
        }
        draw();
    };

    const onClick = () => advance(performance.now());
    button.addEventListener("click", onClick);

    return { measure, tick, angle: () => angle, destroy: () => button.removeEventListener("click", onClick) };
};

/** The header shows at the top of the page and whenever you scroll back up. */
const watchHeader = (root: HTMLElement) => {
    const bar = root.querySelector<HTMLElement>(".bar")!;
    let last = window.scrollY;
    const onScroll = () => {
        const y = Math.max(0, window.scrollY);
        if (y < 24) bar.classList.remove("away");
        else if (Math.abs(y - last) < 6) return;
        else bar.classList.toggle("away", y > last);
        last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
};

/** Starts the page moving, as a loader first if there is something to wait for. */
export const startLanding = (root: HTMLElement, { still, loading }: { still: boolean; loading: boolean }): Landing => {
    const wheel = createTitleWheel(root, still);
    const stopHeader = watchHeader(root);
    let running = true;

    if (still) {
        const measure = () => running && wheel.measure();
        measure();
        document.fonts.ready.then(measure);
        window.addEventListener("resize", measure);
        return {
            progress: () => {},
            open: measure,
            stop: () => {
                running = false;
                window.removeEventListener("resize", measure);
                wheel.destroy();
                stopHeader();
            },
        };
    }

    const stage = root.querySelector<HTMLElement>(".stage")!;
    const rowStart = root.querySelector<HTMLElement>(".row-start")!;
    const words = root.querySelector<HTMLElement>(".words")!;
    const glass = root.querySelector<HTMLElement>(".glass")!;
    const aurora = root.querySelector<HTMLElement>(".aurora")!;
    const rowAurora = root.querySelector<HTMLElement>(".aurora.behind-row")!;
    const outerGears = [...root.querySelectorAll<HTMLElement>(".gears > div")].reverse();
    const tiles = [...root.querySelectorAll<HTMLElement>(".tile")].map((element) => ({
        element,
        pic: element.querySelector<HTMLElement>(".pic")!,
        shade: element.querySelector<HTMLElement>(".shade"),
        caption: element.querySelector<HTMLElement>(".cap")!,
        lift: 0,
        liftSpeed: 0,
    }));
    const labels = [...root.querySelectorAll<HTMLElement>(".label")];
    const last = PROJECTS.length - 1;

    let vw = 0;
    let vh = 0;
    let tileWidth = 0;
    let gap = 0;
    let tall = false;
    let scroll = window.scrollY;
    let scrollSpeed = 0;
    const pointer = { x: 0, y: 0 };
    const drift = { x: 0, y: 0 };
    let hovered = -1;
    let lastTime = 0;
    let gear = 0;
    let lastAngle = wheel.angle();
    let request = 0;
    let spin = 0;
    let loaded = 0;
    let loaderSize = LOADER_SIZE[0];
    /** 0 while loading, 1 once the glass has opened into the hero. The spring takes it a little past both ends. */
    let opened = loading ? 0 : 1;
    let openSpeed = 0;
    let opening = false;

    const row = stepThroughRow(stage, () => ({ start: vh * ROW_AT, step: (vh * ROW_SCROLL) / last, last }));

    const measure = () => {
        if (!running) return;
        vw = stage.clientWidth;
        vh = stage.clientHeight;
        tall = vw / vh < 0.95;
        tileWidth = Math.min(vw * 0.84, 940, (vh - 290) * 1.6);
        gap = clamp(vw * 0.075, 28, 130);
        for (const { element } of tiles) element.style.width = `${tileWidth}px`;
        rowStart.style.top = `${vh * ROW_AT}px`;
        wheel.measure();
    };

    const placeTiles = (time: number, screens: number, dt: number) => {
        const pan = clamp((screens - ROW_AT) / ROW_SCROLL) * last;
        const rowY = vh * (0.455 + Math.max(0, ROW_AT - screens));

        tiles.forEach((tile, i) => {
            const { element, pic, shade, caption } = tile;
            const spot = (tall ? TALL : WIDE)[i] as Spot | undefined;
            const rowX = vw / 2 + (i - pan) * (tileWidth + gap);
            // Each tile drops a beat after the one before it.
            const progress = clamp((screens - 0.03 - Math.min(i, 5) * 0.035) / 0.86);
            const landed = smooth(progress);
            const afloat = 1 - landed;
            tile.liftSpeed += ((Number(hovered === i) - tile.lift) * LIFT.stiffness - tile.liftSpeed * LIFT.damping) * dt;
            tile.lift += tile.liftSpeed * dt;
            const lift = tile.lift * afloat;

            let x = rowX;
            let y = rowY;
            let size = 1;
            let tilt = 0;
            if (spot) {
                const phase = time / 1000 + i * 1.9;
                const floatWidth = Math.min(spot.width * vw, spot.width * vh * (tall ? 0.64 : 1.75));
                x = mix(spot.x * vw + Math.sin(phase * 0.5) * 8 + Math.sin(phase * 0.23) * 6 - drift.x * 34 * DEPTH[spot.level], rowX, landed);
                y = mix(spot.y * vh + Math.sin(phase * 0.68) * 13 - drift.y * 26 * DEPTH[spot.level], rowY, landed) - lift * LIFT.rise;
                tilt = afloat * (spot.tilt + Math.sin(phase * 0.42) * 1.5) + Math.sin(Math.PI * progress) * spot.tilt * 0.9;
                size = mix(floatWidth / tileWidth, 1, landed) * (1 + lift * LIFT.grow);
            }

            element.style.transform = `translate(${x - tileWidth / 2}px, ${y - tileWidth * 0.3125}px) rotate(${tilt}deg) scale(${size})`;
            // The gears sit at 10 and 20 in landing.css. A raised tile comes out in front of both, just under the header.
            element.style.zIndex = String(lift > 0.35 ? 29 : ((spot?.level ?? 0) + 1) * 10 + PROJECTS.length - i);
            element.style.visibility = Math.abs(x - vw / 2) > vw / 2 + tileWidth * size * 0.7 ? "hidden" : "";
            if (spot) {
                // The label is its own element, so the gears can't blur it, and it stays the same size as the tile grows.
                const label = labels[i];
                const shown = clamp(1 - progress * 6);
                label.style.visibility = shown ? "" : "hidden";
                if (shown) {
                    const [edge, side] = spot.label.split(" ");
                    const across = side === "left" ? `${(-tileWidth * size) / 2 + 4}px` : `calc(${(tileWidth * size) / 2 - 4}px - 100%)`;
                    const along = tileWidth * size * 0.3125 + 9;
                    label.style.opacity = String(shown);
                    label.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg) translate(${across}, ${edge === "top" ? `calc(${-along}px - 100%)` : `${along}px`})`;
                }
            }
            pic.style.setProperty("--r", `${14 / size}px`);
            if (shade) shade.style.opacity = String(afloat * 0.42 + lift * 0.25);
            caption.style.opacity = String(clamp((progress - 0.86) / 0.14) * clamp(1.5 - Math.abs(i - pan) * 1.7));
        });
    };

    const fadeHero = (screens: number) => {
        const angle = wheel.angle();
        gear += (((angle - lastAngle) % 360) + 540) % 360 - 180;
        lastAngle = angle;

        const gone = clamp((screens - 0.42) / 0.36);
        const visibility = gone === 1 ? "hidden" : "";
        words.style.opacity = String(1 - gone);
        words.style.transform = `scale(${1 - gone * 0.06})`;
        words.style.visibility = glass.style.visibility = visibility;
        // Fade the glass layer by layer: opacity on their parent would switch the blur off.
        for (const layer of glass.children) (layer as HTMLElement).style.opacity = String(1 - gone);
        glass.style.transform = `rotate(${gear * GEARS[0] + spin}deg) scale(${mix(loaderSize, 1 + clamp(screens) * 0.35, opened)})`;

        outerGears.forEach((outer, i) => {
            const ratio = GEARS[i + 1];
            outer.style.setProperty("--shown", String(clamp(opened) * (1 - gone)));
            outer.style.visibility = visibility;
            // The stage is pinned, so the gears are moved to scroll away with the glass.
            outer.style.transform = `translateY(${-window.scrollY}px) rotate(${gear * ratio + (spin * ratio) / GEARS[0]}deg) scale(${mix(0.6, 1, opened)})`;
        });

        const glow = 1 - clamp((screens - 0.5) / 0.9);
        aurora.style.opacity = String(glow);
        aurora.style.visibility = glow ? "" : "hidden";
        const rowGlow = clamp((screens - 0.55) / 0.6) * (1 - clamp((screens - ROW_AT - ROW_SCROLL - 0.2) / 0.7));
        rowAurora.style.opacity = String(rowGlow);
        rowAurora.style.visibility = rowGlow ? "" : "hidden";
    };

    const frame = (time: number) => {
        const dt = Math.min(0.05, (time - lastTime) / 1000);
        lastTime = time;
        // A spring with no bounce, so moving to a card eases in as well as out.
        const goal = row.scroll();
        const rate = goal > vh * ROW_AT - 2 ? GLIDE : FOLLOW;
        const behind = scroll - goal;
        const push = scrollSpeed + rate * behind;
        const fade = Math.exp(-rate * dt);
        scroll = goal + (behind + push * dt) * fade;
        scrollSpeed = (scrollSpeed - push * rate * dt) * fade;
        if (Math.abs(goal - scroll) < 0.2 && Math.abs(scrollSpeed) < 2) {
            scroll = goal;
            scrollSpeed = 0;
        }
        const follow = 1 - Math.exp(-dt * 3.5);
        drift.x += (pointer.x - drift.x) * follow;
        drift.y += (pointer.y - drift.y) * follow;

        const screens = scroll / vh;
        if (screens < ROW_AT + ROW_SCROLL + 1.1) placeTiles(time, screens, dt);
        if (opening) {
            openSpeed += ((1 - opened) * SPRING.stiffness - openSpeed * SPRING.damping) * dt;
            opened += openSpeed * dt;
            if (Math.abs(1 - opened) < 0.001 && Math.abs(openSpeed) < 0.01) {
                opened = 1;
                opening = false;
            }
        }
        spin += mix(LOADER_SPIN, IDLE_SPIN, opened) * dt;
        loaderSize += (mix(LOADER_SIZE[0], LOADER_SIZE[1], loaded) - loaderSize) * follow;
        if (opened === 1) wheel.tick(time);
        fadeHero(screens);
        request = requestAnimationFrame(frame);
    };

    const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        pointer.x = event.clientX / vw - 0.5;
        pointer.y = event.clientY / vh - 0.5;
    };
    // The hidden caption below a tile doesn't raise it, but keeps it raised, so the lift can't slip out from under the pointer.
    const onPointerOver = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const target = event.target as Element;
        const index = tiles.findIndex(({ element }) => element.contains(target));
        if (index < 0 || index === hovered || tiles[index].pic.contains(target)) hovered = index;
        else hovered = -1;
    };
    const onPointerLeave = () => {
        hovered = -1;
    };
    // Tabbing to a project brings it to the middle of the row.
    const onFocus = (event: FocusEvent) => {
        const index = tiles.findIndex(({ element }) => element === event.target);
        if (index >= 0 && tiles[index].element.matches(":focus-visible")) row.goTo(index);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    document.fonts.ready.then(measure);
    window.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerover", onPointerOver);
    root.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("focusin", onFocus);
    measure();
    request = requestAnimationFrame(frame);

    return {
        progress: (share) => {
            loaded = share;
        },
        open: () => {
            measure();
            opening = true;
            openSpeed = SPRING.pull;
        },
        stop: () => {
            running = false;
            cancelAnimationFrame(request);
            resize.disconnect();
            window.removeEventListener("pointermove", onPointerMove);
            root.removeEventListener("pointerover", onPointerOver);
            root.removeEventListener("pointerleave", onPointerLeave);
            stage.removeEventListener("focusin", onFocus);
            wheel.destroy();
            row.destroy();
            stopHeader();
        },
    };
};
