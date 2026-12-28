import { ReactNode } from "react";
import Badge, { BadgeProps } from "./Badge";
import Reveal from "./Reveal";
import { ExternalIcon } from "./icons";

interface ProjectHeaderProps {
    org: string;
    subtitle: string;
    title: string;
    badges: BadgeProps[];
    description: ReactNode;
    details: { label: string; value: ReactNode }[];
    liveLink?: string;
}

const ProjectHeader = ({ org, subtitle, title, badges, description, details, liveLink }: ProjectHeaderProps) => (
    <Reveal className="col-span-full max-md:px-6 md:col-span-10 md:col-start-4 flex flex-col gap-16 md:gap-24 pt-40 md:pt-64">
        <div className="flex justify-between pb-5 border-b-2 border-line-strong tracking-tight">
            <p>{org}</p>
            <p>{subtitle}</p>
        </div>
        <div className="flex flex-col gap-12">
            <div className="flex max-md:flex-col md:items-center justify-between gap-8">
                <h1 className="md:max-w-[65%] shrink-0 font-averia-serif text-4xl md:text-6xl tracking-tight text-ink">
                    {title}
                    {liveLink && (
                        <a href={liveLink} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${title}`} className="inline-block ml-4 p-1 align-middle opacity-70 hover:scale-110 hover:opacity-100 transition-all">
                            <ExternalIcon className="h-4 md:h-5" />
                        </a>
                    )}
                </h1>
                <div className="flex-1 flex flex-wrap gap-3 md:justify-end">
                    {badges.map((badge) => (
                        <Badge key={badge.label} {...badge} />
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-6">{typeof description === "string" ? <p>{description}</p> : description}</div>
                <dl className="flex max-md:flex-col gap-5 md:gap-10 justify-between">
                    {details.map(({ label, value }) => (
                        <div key={label} className="flex md:flex-col gap-3">
                            <dt className="font-averia-serif font-bold text-accent max-md:shrink-0">{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    </Reveal>
);

export default ProjectHeader;
