import { useRef, useState } from "react";
import { useIsPhone } from "../hooks/useIsPhone";
import Reveal from "./Reveal";
import { ArrowIcon, ChevronIcon } from "./icons";

export interface Persona {
    name: string;
    age: number;
    occupation: string;
    location: string;
    description: string;
    profileImage: string;
    insights: string[];
    painPoints: string[];
    goals: string[];
    /** The persona's own hue. Headings and the lower panel are mixed from it to suit the theme. */
    bgColor: string;
}

const heading = (hue: string) => ({ color: `color-mix(in oklab, ${hue} 50%, var(--ink))` });
const panel = (hue: string) => ({ backgroundColor: `color-mix(in oklab, ${hue} 10%, var(--surface))` });

interface PointsProps {
    title: string;
    points: string[];
    hue: string;
    open: boolean;
    onToggle: () => void;
}

/** A list of points. On phones it folds away under its title. */
const Points = ({ title, points, hue, open, onToggle }: PointsProps) => {
    const isPhone = useIsPhone();
    return (
        <div className="flex flex-col md:flex-1 md:gap-4 max-md:border-t border-line">
            <h4 className="text-2xl font-bold" style={heading(hue)}>
                {isPhone ? (
                    <button type="button" aria-expanded={open} onClick={onToggle} className="flex w-full items-center justify-between p-8 cursor-pointer">
                        {title}
                        <ChevronIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                ) : (
                    title
                )}
            </h4>
            <div className={`grid transition-all duration-200 ease-out ${open ? "grid-rows-[1fr]" : "max-md:grid-rows-[0fr] max-md:invisible"}`}>
                <ul className="flex flex-col gap-px md:gap-4 min-h-0 overflow-hidden md:list-disc md:pl-8 max-md:text-base">
                    {points.map((point) => (
                        <li key={point} className="max-md:bg-surface max-md:px-8 max-md:py-5">
                            {point}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const STEPS = [
    { step: -1, label: "Previous persona", icon: "rotate-180" },
    { step: 1, label: "Next persona", icon: "" },
];

/** The people a project was designed for, one card at a time. */
const Personas = ({ personas }: { personas: Persona[] }) => {
    const track = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    // Shared by all the cards, so the next persona opens the way the last one was left.
    const [open, setOpen] = useState({ painPoints: false, goals: false });

    const offsetOf = (index: number) => {
        const cards = track.current!.children as HTMLCollectionOf<HTMLElement>;
        return cards[index].offsetLeft - cards[0].offsetLeft;
    };

    const onScroll = () => {
        const { scrollLeft } = track.current!;
        const distances = personas.map((_, index) => Math.abs(offsetOf(index) - scrollLeft));
        setActive(distances.indexOf(Math.min(...distances)));
    };

    return (
        <Reveal className="col-span-full grid grid-cols-8 md:grid-cols-16 gap-y-4 max-md:px-6">
            <div className="col-span-full md:col-span-3 flex items-start justify-end md:justify-center gap-5 py-4 md:py-8">
                {STEPS.map(({ step, label, icon }) => (
                    <button
                        key={label}
                        type="button"
                        aria-label={label}
                        disabled={!personas[active + step]}
                        onClick={() => track.current!.scrollTo({ left: offsetOf(active + step), behavior: "smooth" })}
                        className="p-4 rounded-full border border-line bg-surface text-ink text-[2rem] enabled:hover:border-line-strong enabled:hover:text-accent disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                        <ArrowIcon className={icon} />
                    </button>
                ))}
            </div>
            <div ref={track} onScroll={onScroll} className="col-span-full md:col-span-13 flex gap-9 overflow-x-auto custom-scrollbar snap-x snap-mandatory">
                {personas.map(({ name, age, occupation, location, description, profileImage, insights, painPoints, goals, bgColor }) => (
                    // The last card's margin lets it, too, reach the left edge.
                    <article key={name} className="flex flex-col gap-5 shrink-0 w-full max-w-4xl snap-start last:mr-[max(0px,calc(100%-56rem))]">
                        <div className="flex flex-col gap-4 md:gap-8 p-5 md:p-8 rounded-[15px] border border-line bg-surface">
                            <div className="flex items-center gap-4 md:gap-6">
                                <img className="h-20 w-auto" src={profileImage} alt={`Portrait of ${name}`} />
                                <div className="flex flex-col md:gap-1">
                                    <h3 className="text-2xl md:text-3xl font-bold text-ink">{name}</h3>
                                    <p className="text-sm md:text-lg">
                                        Aged {age} · {occupation} {location}
                                    </p>
                                </div>
                            </div>
                            <p>{description}</p>
                        </div>
                        <div className="flex flex-col flex-1 rounded-[15px] border border-line overflow-hidden">
                            <div className="flex flex-col gap-4 px-6 py-10 md:px-10 bg-surface">
                                <h4 className="text-2xl font-bold" style={heading(bgColor)}>Insights</h4>
                                <ul className="list-disc pl-4 md:pl-8">
                                    {insights.map((insight) => (
                                        <li key={insight}>{insight}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex max-md:flex-col flex-1 md:gap-4 md:p-12" style={panel(bgColor)}>
                                <Points title="Pain Points" points={painPoints} hue={bgColor} open={open.painPoints} onToggle={() => setOpen({ ...open, painPoints: !open.painPoints })} />
                                <Points title="Goals" points={goals} hue={bgColor} open={open.goals} onToggle={() => setOpen({ ...open, goals: !open.goals })} />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </Reveal>
    );
};

export default Personas;
