import { PINWHEEL } from "../shapes";

/** Cuts an element to the pinwheel's outline. */
export const mask = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 518 537'><path d='${PINWHEEL}'/></svg>`
)}") center / 100% 100%`;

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
                    <stop stopColor="#fff" stopOpacity=".75" />
                    <stop offset=".38" stopColor="#fff" stopOpacity="0" />
                    <stop offset=".7" stopColor="#fff" stopOpacity="0" />
                    <stop offset="1" stopColor="#fff" stopOpacity=".5" />
                </linearGradient>
                <linearGradient id="glass-tint" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#f0c4a8" />
                    <stop offset=".5" stopColor="#f6dccb" />
                    <stop offset="1" stopColor="#f3b48f" />
                </linearGradient>
                <linearGradient id="glass-rim" x1=".08" y1="0" x2=".92" y2="1">
                    <stop stopColor="#f08542" stopOpacity=".6" />
                    <stop offset=".3" stopColor="#f0c4a8" stopOpacity=".12" />
                    <stop offset=".55" stopColor="#eda77c" stopOpacity=".45" />
                    <stop offset=".75" stopColor="#f0c4a8" stopOpacity=".08" />
                    <stop offset="1" stopColor="#f08542" stopOpacity=".5" />
                </linearGradient>
                <linearGradient id="glass-ember" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#f6b58c" />
                    <stop offset="1" stopColor="#f08542" />
                </linearGradient>
            </defs>
            <use className="ember" href="#glass-shape" fill="url(#glass-ember)" />
            <g clipPath="url(#glass-inside)" fill="none">
                <use href="#glass-shape" fill="url(#glass-sheen)" />
                <use href="#glass-shape" stroke="url(#glass-tint)" strokeWidth="30" strokeOpacity=".55" filter="url(#glass-soft)" />
                <use href="#glass-shape" stroke="#fff" strokeWidth="9" filter="url(#glass-softer)" />
            </g>
            <use href="#glass-shape" fill="none" stroke="url(#glass-rim)" strokeWidth="1.25" />
        </svg>
    </div>
);

export default GlassPinwheel;
