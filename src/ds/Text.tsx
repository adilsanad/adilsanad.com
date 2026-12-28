import { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import Reveal from "./Reveal";

/** The reading column that runs down the middle of a project page. */
export const Column = ({ children, id, ruled = false }: { children: ReactNode; id?: string; ruled?: boolean }) => (
    <Reveal id={id} className={`col-span-full max-md:px-6 md:col-span-10 md:col-start-4 flex flex-col ${ruled ? "gap-10 pt-20 border-t border-line" : "gap-14"}`}>
        {children}
    </Reveal>
);

/** Paragraphs that belong together. */
export const Prose = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-6">{children}</div>;

/** A titled part of the reading column, under a rule. */
export const Chapter = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
    <Column id={id} ruled>
        <h2 className="font-averia-serif font-medium tracking-tight text-[2em] leading-tight text-ink">{title}</h2>
        {children}
    </Column>
);

/** The question the project set out to answer. */
export const ProblemCard = ({ children }: { children: ReactNode }) => (
    <div className="flex flex-col gap-5 p-6 md:p-9 border border-accent rounded-[12px] bg-tint text-accent">
        <h2 className="font-averia-serif italic text-[2em] leading-tight">Problem</h2>
        <p>{children}</p>
    </div>
);

/** A link inside a paragraph. */
export const TextLink = (props: ComponentProps<typeof Link>) => <Link className="underline underline-offset-4 hover:text-accent transition-colors" {...props} />;
