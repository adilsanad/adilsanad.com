import { HashLink } from "react-router-hash-link";
import Reveal from "./Reveal";
import { ArrowIcon } from "./icons";

interface BriefItem {
    title: string;
    description: string;
    /** A part of the same page to jump to. */
    hashLink?: string;
}

/** The three parts of the work, in order. */
const DesignBrief = ({ items }: { items: BriefItem[] }) => (
    <Reveal className="col-span-full flex flex-col gap-9 bg-tint lg:px-25 py-12">
        <h2 className="px-7 text-[2em] font-bold text-accent">design brief</h2>
        <ol className="flex max-lg:flex-col gap-12 px-7 py-10 lg:p-16">
            {items.map(({ title, description, hashLink }, index) => (
                <li key={title} className="flex flex-col gap-6 w-full pb-9 border-b border-line">
                    <span className="font-thin text-faint text-[2em] leading-tight" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="text-[1.6em] md:text-[2em] leading-tight text-ink">
                        {hashLink ? (
                            <HashLink smooth to={hashLink} className="inline-flex items-center gap-3 hover:text-accent transition-colors">
                                {title}
                                <ArrowIcon className="h-[0.6em] rotate-90" />
                            </HashLink>
                        ) : (
                            title
                        )}
                    </h3>
                    <p>{description}</p>
                </li>
            ))}
        </ol>
    </Reveal>
);

export default DesignBrief;
