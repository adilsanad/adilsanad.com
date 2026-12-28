import { PINWHEEL } from "../../ds/shapes";

/** Two larger, fainter pinwheels around the glass. landing.ts turns them, and floats the tiles in front. */
const OuterGears = () => (
    <div className="gears" aria-hidden="true">
        {["far", "near"].map((name) => (
            <div key={name} className={name}>
                <svg viewBox="-2 -2 518 537">
                    <path d={PINWHEEL} vectorEffect="non-scaling-stroke" />
                </svg>
            </div>
        ))}
    </div>
);

export default OuterGears;
