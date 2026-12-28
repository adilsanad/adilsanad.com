import { GridIcon, RowIcon } from "../../ds";
import type { View } from "../landing";

const VIEWS = [
    { view: "row", label: "Show as a row", Icon: RowIcon },
    { view: "grid", label: "Show as a grid", Icon: GridIcon },
] as const;

/** Switches the work between one card at a time and a grid. landing.ts brings it in with the cards. */
const ViewToggle = ({ view, onChange }: { view: View; onChange: (view: View) => void }) => (
    <div className="view-toggle" role="group" aria-label="Layout" data-view={view}>
        {VIEWS.map(({ view: option, label, Icon }) => (
            <button key={option} type="button" aria-label={label} title={label} aria-pressed={view === option} onClick={() => onChange(option)}>
                <Icon />
            </button>
        ))}
    </div>
);

export default ViewToggle;
