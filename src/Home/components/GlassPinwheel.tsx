import { PINWHEEL } from "../../ds/shapes";

/** Cuts an element to the pinwheel's outline. */
export const mask = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 518 537'><path d='${PINWHEEL}'/></svg>`
)}") center / 100% 100%`;

/** A gradient stop coloured by a token, which SVG attributes can't take. */
const Stop = ({ at = 0, colour, opacity = 1 }: { at?: number; colour: `--${string}`; opacity?: number }) => (
    <stop offset={at} style={{ stopColor: `var(${colour})`, stopOpacity: opacity }} />
);

/** The frosted glass behind the job titles, and the site's loader. landing.ts turns it and sizes it to the active title. */
const GlassPinwheel = () => (
    <div className="glass" aria-hidden="true">
        <div className="frost" style={{ mask, WebkitMask: mask }} />
        <svg viewBox="-2 -2 518 537">
            <defs>
                <path id="glass-shape" d={PINWHEEL} />
                <clipPath id="glass-inside"><use href="#glass-shape" /></clipPath>
                <filter id="glass-soft" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="9" /></filter>
                <filter id="glass-softer" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="3" /></filter>
                <linearGradient id="glass-sheen" x1=".1" y1="0" x2=".9" y2="1">
                    <Stop colour="--glass-shine" />
                    <Stop at={0.38} colour="--glass-shine" opacity={0} />
                    <Stop at={0.7} colour="--glass-shine" opacity={0} />
                    <Stop at={1} colour="--glass-shine" />
                </linearGradient>
                <linearGradient id="glass-tint" x1="0" y1="0" x2="1" y2="1">
                    <Stop colour="--glass-warm-soft" />
                    <Stop at={0.5} colour="--glass-warm-faint" />
                    <Stop at={1} colour="--glass-warm" />
                </linearGradient>
                <linearGradient id="glass-rim" x1=".08" y1="0" x2=".92" y2="1">
                    <Stop colour="--glass-line" />
                    <Stop at={0.3} colour="--glass-line-faint" />
                    <Stop at={0.55} colour="--glass-line" opacity={0.75} />
                    <Stop at={0.75} colour="--glass-line-faint" />
                    <Stop at={1} colour="--glass-line" opacity={0.85} />
                </linearGradient>
                <linearGradient id="glass-ember" x1="0" y1="0" x2="1" y2="1">
                    <Stop colour="--ember-light" />
                    <Stop at={1} colour="--ember" />
                </linearGradient>
            </defs>
            <use className="ember" href="#glass-shape" fill="url(#glass-ember)" />
            <g clipPath="url(#glass-inside)" fill="none">
                <use href="#glass-shape" fill="url(#glass-sheen)" />
                <use href="#glass-shape" stroke="url(#glass-tint)" strokeWidth="30" strokeOpacity=".55" filter="url(#glass-soft)" />
                <use href="#glass-shape" style={{ stroke: "var(--glass-lip)" }} strokeWidth="9" filter="url(#glass-softer)" />
            </g>
            <use href="#glass-shape" fill="none" stroke="url(#glass-rim)" strokeWidth="1.25" />
        </svg>
    </div>
);

export default GlassPinwheel;
