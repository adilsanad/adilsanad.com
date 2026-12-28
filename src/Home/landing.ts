/**
 * Motion for the landing page. React renders the markup once and this moves it, because
 * every tile changes on every frame and that would be wasted work as React state.
 */
import { createAurora } from "./aurora";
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

/** How the work is laid out on wide screens: one card at a time, or two to a row. */
export type View = "row" | "grid";

/** The grid: its widest, the room beside it for the toggle, the space under each caption, and seconds to change layout. */
const GRID = { width: 1240, side: 84, below: 44, change: 0.85 };

export interface Landing {
    /** Tells the loader how much has arrived, from 0 to 1. */
    progress: (share: number) => void;
    /** Opens the loader into the page. */
    open: () => void;
    /** The project being looked at, if any, so a new layout can start from the same one. */
    card: () => number | null;
    /** Moves the cards into the other layout, staying on the same project. */
    setView: (view: View) => void;
    stop: () => void;
}

interface Spot {
    /** Centre, as a share of the screen. */
    x: number;
    y: number;
    width: number;
    /** Tilt in degrees. */
    tilt: number;
    /** The corner of the tile its label lines up with. */
    label: "top left" | "top right" | "bottom left" | "bottom right";
}

/** The spring that raises a floating tile under the pointer, and how far it goes: pixels up, and extra size. */
const LIFT = { stiffness: 260, damping: 21, rise: 12, grow: 0.09 };

// Where the first projects float, in the order they have in the row. The second and third swap sides on their way down:
// each tile stays behind the ones before it, so the third passes behind.
const WIDE: Spot[] = [
    { x: 0.135, y: 0.33, width: 0.245, tilt: -7, label: "bottom left" },
    { x: 0.765, y: 0.965, width: 0.185, tilt: -5, label: "top right" },
    { x: 0.178, y: 0.8, width: 0.19, tilt: 4, label: "bottom left" },
    { x: 0.79, y: 0.21, width: 0.175, tilt: 6, label: "bottom right" },
    { x: 0.88, y: 0.575, width: 0.235, tilt: -4, label: "top right" },
];
const TALL: Spot[] = [
    { x: 0.24, y: 0.215, width: 0.44, tilt: -6, label: "top right" },
    { x: 0.13, y: 0.795, width: 0.38, tilt: -7, label: "bottom right" },
    { x: 0.47, y: 0.9, width: 0.34, tilt: 4, label: "bottom left" },
    { x: 0.84, y: 0.235, width: 0.37, tilt: 7, label: "top left" },
    { x: 0.81, y: 0.81, width: 0.45, tilt: -4, label: "bottom left" },
];

/** Phones float only the newest three, around a smaller glass. */
const SMALL: Spot[] = [
    { x: 0.31, y: 0.19, width: 0.44, tilt: -5, label: "bottom left" },
    { x: 0.25, y: 0.83, width: 0.38, tilt: 5, label: "bottom left" },
    { x: 0.74, y: 0.87, width: 0.4, tilt: -5, label: "bottom right" },
];
/** A phone on its side. The first tile sits lower, clear of the header. */
const SHORT: Spot[] = WIDE.slice(0, SMALL.length).map((spot, i) => (i ? spot : { ...spot, y: 0.43 }));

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
        const middle = outer.top + outer.height / 2;
        const reach = [...blurb.children].map((line) => {
            // The words themselves, as a balanced paragraph is wider than its lines.
            const range = document.createRange();
            range.selectNodeContents(line);
            const { width, bottom } = range.getBoundingClientRect();
            return Math.hypot(width / 2, bottom - middle);
        });
        smallest = clamp((Math.max(...reach) + 12) / ((glass.offsetWidth / 2) * 0.93), 0.84, 1);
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

/** Starts the page moving, as a loader first if there is something to wait for. */
interface Options {
    /** Reduced motion: nothing moves by itself. */
    still: boolean;
    loading: boolean;
    /** Small screens: the hero scrolls away with its tiles, and the work is an ordinary column below it. */
    column: boolean;
    /** The project to start at, if the layout changed while someone was looking at it. */
    card: number | null;
    view: View;
}

export const startLanding = (root: HTMLElement, { still, loading, column, card, view }: Options): Landing => {
    const wheel = createTitleWheel(root, still);
    const heroGlow = root.querySelector<HTMLCanvasElement>(".aurora")!;
    const heroAurora = createAurora(heroGlow);
    let running = true;

    if (still) {
        const measure = () => running && wheel.measure();
        measure();
        document.fonts.ready.then(measure);
        window.addEventListener("resize", measure);
        return {
            progress: () => {},
            open: measure,
            card: () => null,
            setView: () => {},
            stop: () => {
                running = false;
                window.removeEventListener("resize", measure);
                heroAurora.stop();
                wheel.destroy();
            },
        };
    }

    const stage = root.querySelector<HTMLElement>(".stage")!;
    const track = root.querySelector<HTMLElement>(".track")!;
    const toggle = root.querySelector<HTMLElement>(".view-toggle");
    const rowStart = root.querySelector<HTMLElement>(".row-start");
    const words = root.querySelector<HTMLElement>(".words")!;
    const glass = root.querySelector<HTMLElement>(".glass")!;
    const rowGlow = root.querySelector<HTMLCanvasElement>(".aurora.behind-row");
    const rowAurora = rowGlow && createAurora(rowGlow, PROJECTS.map(({ mount }) => mount));
    const cards = [...root.querySelectorAll<HTMLElement>(".projects > *")];
    const outerGears = [...root.querySelectorAll<HTMLElement>(".gears > div")].reverse();
    const tiles = [...root.querySelectorAll<HTMLElement>(".tile")].map((element) => ({
        element,
        pic: element.querySelector<HTMLElement>(".pic")!,
        shade: element.querySelector<HTMLElement>(".shade"),
        caption: element.querySelector<HTMLElement>(".cap"),
        width: 0,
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
    /** The grid's size: a card's width, the gap beside it, the first row's top, and the distance between rows. */
    let grid = { width: 0, card: 0, gap: 0, top: 0, pitch: 1 };
    /** How far the page scrolls while the stage is pinned. */
    let travel = 0;
    /** 0 in a row and 1 in a grid. The card in view at the change goes first, and the others follow. */
    let gridded = view === "grid" ? 1 : 0;
    let leader = 0;
    /** The card at the middle of the row, and how far down the grid is. Each waits where it was while the other is showing. */
    let pan = 0;
    let shift = 0;
    /** The card the grid was opened from, until it is scrolled. */
    let opener: { card: number; shift: number } | null = null;
    let spots = WIDE;
    let cardTops: number[] = [];
    let current: number | null = null;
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
    let placed = false;

    const startRow = () => stepThroughRow(stage, () => ({ start: vh * ROW_AT, step: (vh * ROW_SCROLL) / last, last }));
    let row = column || view === "grid" ? null : startRow();

    const floatWidth = ({ width }: Spot) => Math.min(width * vw, width * vh * (tall ? 0.64 : 1.75));

    const centre = (index: number) => cards[index].scrollIntoView({ block: "center", behavior: "instant" });

    const measureGrid = () => {
        const width = Math.min(GRID.width, vw - GRID.side * 2);
        const between = clamp(vw * 0.03, 22, 44);
        const cardWidth = (width - between) / 2;
        stage.style.setProperty("--cap-width", `${cardWidth}px`);
        stage.style.setProperty("--cap-scale", String(tileWidth / cardWidth));
        const captions = tiles.map(({ element, caption }) => {
            const was = element.classList.contains("in-grid");
            element.classList.add("in-grid");
            const height = caption!.offsetHeight;
            element.classList.toggle("in-grid", was);
            return height;
        });
        grid = {
            width,
            card: cardWidth,
            gap: between,
            top: vh * 0.455 - tileWidth * 0.3125,
            pitch: cardWidth * 0.625 + Math.max(...captions) + GRID.below,
        };
        setTravel();
    };
    const setTravel = () => {
        const rows = Math.ceil(tiles.length / 2);
        travel = view === "grid" ? Math.max(0, grid.top + rows * grid.pitch - vh) : vh * ROW_SCROLL;
        track.style.height = `${vh * (ROW_AT + 1) + travel}px`;
    };
    /** Scrolls the grid so that this card's row is at the top. */
    const goToRow = (index: number) => window.scrollTo({ top: vh * ROW_AT + Math.min(travel, Math.floor(index / 2) * grid.pitch), behavior: "instant" });

    const measure = () => {
        if (!running) return;
        const turned = vw > 0 && vw !== stage.clientWidth;
        vw = stage.clientWidth;
        vh = stage.clientHeight;
        tall = vw / vh < 0.95;
        spots = column ? (tall ? SMALL : SHORT) : tall ? TALL : WIDE;
        tileWidth = Math.min(vw * 0.84, 940, (vh - 290) * 1.6);
        gap = clamp(vw * 0.075, 28, 130);
        // Tiles that become row cards are drawn at that size and shrunk to float. The others are drawn as they are.
        tiles.forEach((tile, i) => {
            tile.width = column ? floatWidth(spots[i]) : tileWidth;
            tile.element.style.width = `${tile.width}px`;
        });
        if (!column) measureGrid();
        if (rowStart) rowStart.style.top = `${vh * ROW_AT}px`;
        // A column gets much longer or shorter when a phone is turned, so keep the same project on screen.
        if (column && turned && current !== null) centre(current);
        cardTops = cards.map((element) => element.getBoundingClientRect().top + window.scrollY);
        wheel.measure();
    };

    const placeTiles = (time: number, screens: number, dt: number) => {
        const below = vh * Math.max(0, ROW_AT - screens);
        const rowY = vh * 0.455 + below;
        if (toggle) {
            const shown = clamp((screens - ROW_AT + 0.12) / 0.1);
            const beside = mix(tileWidth / 2 + gap / 2, grid.width / 2 + GRID.side / 2, smooth(gridded));
            toggle.style.opacity = String(shown);
            toggle.style.visibility = shown ? "" : "hidden";
            toggle.style.transform = `translate(${vw / 2 + beside}px, ${grid.top + below}px) translateX(-50%)`;
        }

        tiles.forEach((tile, i) => {
            const { element, pic, shade, caption, width } = tile;
            const spot = spots[i] as Spot | undefined;
            const moved = column ? 0 : smooth(clamp(gridded * 1.3 - Math.min(5, Math.abs(i - leader)) * 0.06));
            const homeX = mix(vw / 2 + (i - pan) * (tileWidth + gap), vw / 2 + (i % 2 ? 0.5 : -0.5) * (grid.card + grid.gap), moved);
            const homeY = mix(rowY, grid.top + grid.card * 0.3125 + Math.floor(i / 2) * grid.pitch - shift + below, moved);
            const homeSize = mix(1, grid.card / width, moved);
            // Each tile drops a beat after the one before it.
            const progress = clamp((screens - 0.03 - Math.min(i, 5) * 0.035) / 0.86);
            const landed = smooth(progress);
            const afloat = 1 - landed;
            tile.liftSpeed += ((Number(hovered === i) - tile.lift) * LIFT.stiffness - tile.liftSpeed * LIFT.damping) * dt;
            tile.lift += tile.liftSpeed * dt;
            const lift = tile.lift * afloat;

            let x = homeX;
            let y = homeY;
            let size = homeSize;
            let tilt = 0;
            if (spot) {
                const phase = time / 1000 + i * 1.9;
                x = mix(spot.x * vw + Math.sin(phase * 0.5) * 8 + Math.sin(phase * 0.23) * 6 - drift.x * 40, homeX, landed);
                y = mix(spot.y * vh + Math.sin(phase * 0.68) * 13 - drift.y * 30, homeY, landed) - lift * LIFT.rise;
                tilt = afloat * (spot.tilt + Math.sin(phase * 0.42) * 1.5) + Math.sin(Math.PI * progress) * spot.tilt * 0.9;
                size = mix(floatWidth(spot) / width, homeSize, landed) * (1 + lift * LIFT.grow);
            }

            element.style.transform = `translate(${x - width / 2}px, ${y - width * 0.3125}px) rotate(${tilt}deg) scale(${size})`;
            // In front of the gears and the glass, which sit at 20 in landing.css. A raised tile comes out over the others, just under the header.
            element.style.zIndex = String(lift > 0.35 ? 29 : 20 + PROJECTS.length - i);
            // A row of the grid just off the screen stays, so the Tab key can reach it.
            const away = moved > 0 && (y < -grid.pitch * 1.6 || y > vh + grid.pitch * 1.1);
            element.style.visibility = away || Math.abs(x - vw / 2) > vw / 2 + width * size * 0.7 ? "hidden" : "";
            if (spot) {
                // The label is its own element, so the gears can't blur it, and it stays the same size as the tile grows.
                const label = labels[i];
                const shown = clamp(1 - progress * 6);
                label.style.visibility = shown ? "" : "hidden";
                if (shown) {
                    const [edge, side] = spot.label.split(" ");
                    const across = side === "left" ? `${(-width * size) / 2 + 4}px` : `calc(${(width * size) / 2 - 4}px - 100%)`;
                    const along = width * size * 0.3125 + 9;
                    label.style.opacity = String(shown);
                    label.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg) translate(${across}, ${edge === "top" ? `calc(${-along}px - 100%)` : `${along}px`})`;
                }
            }
            pic.style.setProperty("--r", `${14 / size}px`);
            if (shade) shade.style.opacity = String(afloat * 0.42 + lift * 0.25);
            if (caption) {
                // The caption is set differently in the grid, so it fades out and back in on the way.
                const inGrid = moved > 0.5;
                if (element.classList.contains("in-grid") !== inGrid) element.classList.toggle("in-grid", inGrid);
                const shown = inGrid ? clamp((moved - 0.7) / 0.3) : clamp(1 - moved * 3) * clamp(1.5 - Math.abs(i - pan) * 1.7);
                caption.style.opacity = String(clamp((progress - 0.86) / 0.14) * shown);
            }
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

        // A pinned stage stays put, so the gears are moved to scroll away with the glass.
        const scrolled = column ? 0 : window.scrollY;
        outerGears.forEach((outer, i) => {
            const ratio = GEARS[i + 1];
            outer.style.setProperty("--shown", String(clamp(opened) * (1 - gone)));
            outer.style.visibility = visibility;
            outer.style.transform = `translateY(${-scrolled}px) rotate(${gear * ratio + (spin * ratio) / GEARS[0]}deg) scale(${mix(0.6, 1, opened)})`;
        });

    };

    /** Fades a glow, and says whether there is anything of it to paint. */
    const show = (glow: HTMLElement, amount: number) => {
        glow.style.opacity = String(amount);
        glow.style.visibility = amount ? "" : "hidden";
        return amount > 0;
    };
    const paintAuroras = (time: number, screens: number) => {
        if (show(heroGlow, 1 - clamp((screens - 0.5) / 0.9))) heroAurora.paint(time);
        if (!rowGlow) return;
        const amount = clamp((screens - 0.55) / 0.6) * (1 - clamp((screens - ROW_AT - travel / vh - 0.2) / 0.7));
        if (show(rowGlow, amount)) rowAurora!.paint(time, mix(pan, travel ? (shift / travel) * last : 0, view === "grid" ? smooth(gridded) : 0));
    };

    /** The project in the middle of the screen. */
    const findCard = (screens: number) => {
        if (screens < 0.6) return null;
        if (!column) {
            if (screens > ROW_AT + travel / vh + 0.5) return null;
            if (view === "row") return Math.round(pan);
            if (opener && Math.abs(opener.shift - shift) < 8) return opener.card;
            return Math.min(last, Math.round(shift / grid.pitch) * 2);
        }
        const below = cardTops.findIndex((top) => top > (screens + 0.5) * vh);
        return below < 0 ? (screens * vh > cardTops[last] + vh * 0.6 ? null : last) : Math.max(0, below - 1);
    };

    const frame = (time: number) => {
        const dt = Math.min(0.05, (time - lastTime) / 1000);
        lastTime = time;
        // A spring with no bounce, so moving to a card eases in as well as out.
        const goal = row ? row.scroll() : window.scrollY;
        const rate = row && goal > vh * ROW_AT - 2 ? GLIDE : FOLLOW;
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
        const pinned = scroll - vh * ROW_AT;
        if (view === "row") pan = clamp(pinned / (vh * ROW_SCROLL)) * last;
        else shift = clamp(pinned, 0, travel);
        gridded = clamp(gridded + (view === "grid" ? dt : -dt) / GRID.change);
        current = findCard(screens);
        paintAuroras(time, screens);
        // In a column the page scrolls the whole hero, so its tiles only float, and rest once it is out of sight.
        const along = column ? 0 : screens;
        const inView = window.scrollY < vh * (column ? 1.1 : ROW_AT + 1.1) + travel;
        if (inView || !placed) placeTiles(time, along, dt);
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
        if (inView || !placed) fadeHero(along);
        placed = true;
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
        if (index < 0 || !tiles[index].element.matches(":focus-visible")) return;
        if (row) row.goTo(index);
        else if (!column) goToRow(index);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    document.fonts.ready.then(measure);
    window.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerover", onPointerOver);
    root.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("focusin", onFocus);
    measure();
    if (card !== null) {
        if (row) row.goTo(card);
        else if (!column) goToRow(card);
        else centre(card);
        scroll = window.scrollY;
    }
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
        card: () => current,
        setView: (next) => {
            if (column || next === view) return;
            const card = current ?? 0;
            view = next;
            leader = card;
            row?.destroy();
            row = null;
            setTravel();
            if (next === "grid") {
                goToRow(card);
                shift = clamp(window.scrollY - vh * ROW_AT, 0, travel);
                opener = { card, shift };
            } else {
                row = startRow();
                row.goTo(card);
                pan = card;
            }
            // The page has jumped, but the cards travel from where they were.
            scroll = window.scrollY;
            scrollSpeed = 0;
        },
        stop: () => {
            running = false;
            cancelAnimationFrame(request);
            resize.disconnect();
            window.removeEventListener("pointermove", onPointerMove);
            root.removeEventListener("pointerover", onPointerOver);
            root.removeEventListener("pointerleave", onPointerLeave);
            stage.removeEventListener("focusin", onFocus);
            heroAurora.stop();
            rowAurora?.stop();
            wheel.destroy();
            row?.destroy();
        },
    };
};
