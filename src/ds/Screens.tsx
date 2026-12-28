import { ReactNode } from "react";
import Reveal from "./Reveal";

interface IntroProps {
    title: string;
    children: ReactNode;
    /** Puts the text beside the title instead of under it, for screens that take the full width. */
    across?: boolean;
}

/** The title and text that introduce a group of screens. */
const Intro = ({ title, children, across }: IntroProps) => (
    <div className="flex flex-col gap-3 max-md:px-10 max-md:pt-18">
        <p>HiFi Screens</p>
        <div className={`flex flex-col pt-5 md:pt-9 gap-4 border-t border-line ${across ? "md:flex-row md:gap-16" : "md:gap-8"}`}>
            <h2 className={`font-averia-serif font-medium tracking-tight leading-tight text-[1.5em] md:text-[2em] text-ink ${across ? "md:flex-1" : ""}`}>{title}</h2>
            <div className={`max-md:text-base text-lg flex flex-col gap-4 ${across ? "md:flex-1" : ""}`}>{typeof children === "string" ? <p>{children}</p> : children}</div>
        </div>
    </div>
);

/** Holds a project's screens, one Screen after another. */
export const Screens = ({ children, id }: { children: ReactNode; id?: string }) => (
    <div id={id} className="col-span-full flex flex-col border-y border-line rounded-[30px] divide-y divide-line overflow-clip">
        {children}
    </div>
);

interface ScreenProps {
    id?: string;
    title: string;
    description: ReactNode;
    /** The pictures: Shots, or anything else. */
    children: ReactNode;
    /** Stacks the text above full-width pictures. */
    across?: boolean;
}

/** One group of screens. The text stays in view beside the pictures as they scroll past. */
export const Screen = ({ id, title, description, children, across = false }: ScreenProps) =>
    across ? (
        <Reveal id={id} className="flex flex-col gap-10 md:gap-20 max-md:pb-12 md:py-36">
            <div className="md:px-24">
                <Intro title={title} across>{description}</Intro>
            </div>
            <div className="min-w-0">{children}</div>
        </Reveal>
    ) : (
        <Reveal id={id} className="flex max-md:flex-col gap-10 md:gap-16 max-md:pb-6 md:py-36 md:px-24">
            <div className="md:flex-1 md:sticky md:top-32 md:self-start">
                <Intro title={title}>{description}</Intro>
            </div>
            <div className="min-w-0 md:flex-3 flex flex-col gap-4">{children}</div>
        </Reveal>
    );
