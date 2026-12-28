import { PINWHEEL } from "../shapes";
import { mask } from "./GlassPinwheel";

/** Two larger, fainter pinwheels around the glass. The nearer one is lightly frosted. landing.ts turns them, and floats the tiles between and in front of them. */
const OuterGears = () => (
    <div className="gears" aria-hidden="true">
        {["far", "near"].map((name) => (
            <div key={name} className={name}>
                {name === "near" && <div className="mist" style={{ mask, WebkitMask: mask }} />}
                <svg viewBox="-2 -2 518 537">
                    <path d={PINWHEEL} vectorEffect="non-scaling-stroke" />
                </svg>
            </div>
        ))}
    </div>
);

export default OuterGears;
