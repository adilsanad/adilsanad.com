import Reveal from "./Reveal";

export interface Swatch {
    name: string;
    /** The colour as the project's guidelines write it. */
    hex: string;
    /** The colour to paint, if it isn't the one written. */
    fill?: string;
    /** The colour of the text on it. */
    text: string;
}

/*
 * Each swatch is a rounded box tilted away from the viewer, which makes it a trapezoid. Every other one
 * tilts the opposite way, so their slanted sides run parallel. The first and last run off the screen: they
 * are half a swatch wider, and tilt around the same middle as the others to keep the same slant. Tilting
 * also moves a box up or down a little, and the translate puts it back.
 */
const TILTS = [
    "[transform:translateY(3.4%)_perspective(var(--depth))_rotateX(-10deg)]",
    "[transform:translateY(-3.4%)_perspective(var(--depth))_rotateX(10deg)]",
];
const EDGES = ["-left-1/2 right-px origin-[66.67%_50%]", "left-px right-px max-md:right-4", "left-px right-px max-md:left-4", "left-px -right-1/2 origin-[33.33%_50%]"];

/** A project's four brand colours: a row across the screen, or two by two on phones. */
export const Palette = ({ swatches }: { swatches: [Swatch, Swatch, Swatch, Swatch] }) => (
    <Reveal className="col-span-full overflow-hidden">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-y-1 [--depth:224px] md:[--depth:300px]">
            {swatches.map(({ name, hex, fill = hex, text }, index) => (
                <li key={name} className="relative flex flex-col items-center justify-center h-44 md:h-59" style={{ color: text }}>
                    <span aria-hidden="true" className={`absolute inset-y-0 border border-ink/10 rounded-[48px] md:rounded-[60px] ${EDGES[index]} ${TILTS[index % 2]}`} style={{ backgroundColor: fill }} />
                    <span className="relative text-xl md:text-3xl font-semibold">{name}</span>
                    <span className="relative md:text-2xl font-light">{hex}</span>
                </li>
            ))}
        </ul>
    </Reveal>
);

/** The names of a project's typefaces, in one large line. */
export const Typefaces = ({ names }: { names: string[] }) => (
    <Reveal className="col-span-full flex max-md:flex-col md:flex-wrap md:items-center md:justify-center gap-x-11 gap-y-9 max-md:px-6 text-5xl">
        <h3 className="text-accent">typography</h3>
        <ul className="flex max-md:flex-col md:items-center gap-6 md:gap-9 max-md:text-4xl font-light">
            {names.map((name) => (
                <li key={name} className="flex items-center gap-9 md:not-first:before:size-3 md:not-first:before:rounded-full md:not-first:before:bg-line-strong">
                    {name}
                </li>
            ))}
        </ul>
    </Reveal>
);
