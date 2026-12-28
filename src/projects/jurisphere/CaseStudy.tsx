import { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import Navbar from "../../common/Navbar";
import Footer from "../../common/Footer";
import DesignBrief from "../../ui/DesignBrief";
import DivAnimation from "../../ui/DivAnimation";
import HiFiScroller from "../../ui/HiFiScroller";
import ProjectHeader from "../../ui/ProjectHeader";
import "./caseStudy.css";

interface CaseStudyProps {
    header: Omit<ComponentProps<typeof ProjectHeader>, "org" | "isMobile">;
    cover: ReactNode;
    /** What was there before, above the problem card. */
    context: ReactNode;
    problem: string;
    brief: ComponentProps<typeof DesignBrief>["items"];
    screens: { title: string; description: ReactNode; media: ReactNode }[];
    next: { title: string; link: string };
    isMobile: boolean;
}

/** Shared page for the Jurisphere case studies, built from the same parts as the other project pages. */
const CaseStudy = ({ header, cover, context, problem, brief, screens, next, isMobile }: CaseStudyProps) => (
    <section className="grid grid-cols-8 md:grid-cols-16 gap-y-24 w-full bg-primary-100 text-neutral-500 font-albert font-normal text-base md:text-xl">
        <Navbar theme="light" style="pinned" isMobile={isMobile} />
        <ProjectHeader {...header} org="Jurisphere" isMobile={isMobile} />

        <DivAnimation className="col-span-full md:col-span-14 md:col-start-2 mx-4 md:mx-6 p-4 pb-0 md:p-16 md:pb-0 rounded-[30px] bg-primary-200 overflow-hidden">
            <div className="overflow-hidden rounded-t-[10px] md:rounded-t-[16px] border-2 border-b-0 border-neutral-100">{cover}</div>
        </DivAnimation>

        <DivAnimation className="col-span-full max-md:px-6 md:col-span-10 md:col-start-4 flex flex-col gap-14">
            <div className="flex flex-col gap-6">{context}</div>
            <div className="flex flex-col gap-5 p-6 md:p-9 border border-primary-500 rounded-[10px] bg-primary-200 text-primary-500">
                <h1 className="font-averia-serif italic text-[2em]">Problem</h1>
                <p>{problem}</p>
            </div>
        </DivAnimation>

        <DesignBrief items={brief} />

        <HiFiScroller wide sections={screens} sectionBg="bg-primary-100" renderImage={(_, index) => screens[index].media} />

        <div className="col-span-full max-md:px-6 md:col-span-10 md:col-start-4 flex flex-col gap-3">
            <p>Next project</p>
            <Link to={next.link} className="font-averia-serif text-4xl md:text-6xl tracking-tight text-neutral-900 hover:text-primary-500 transition-colors">
                {next.title}
            </Link>
        </div>

        <div className="col-span-full">
            <Footer isMobile={isMobile} id="contact" theme="light" />
        </div>
    </section>
);

/** A drawing of a screen, set in a tinted box like the cover. On phones it scrolls sideways, so the text in it stays readable.
    With `corner`, it runs off the bottom right of the box, like the top left corner of something bigger. */
export const Shot = ({ src, alt, caption, corner = false }: { src: string; alt: string; caption: string; corner?: boolean }) => (
    <figure className="flex flex-col gap-3 pb-6 max-md:mx-6">
        <div className={`${corner ? "pt-4 pl-4 md:pt-8 md:pl-8 overflow-hidden" : "p-4 md:p-8"} rounded-[16px] bg-primary-200`}>
            <div className={`md:overflow-hidden max-md:overflow-x-auto custom-scrollbar border-neutral-100 ${corner ? "rounded-tl-[10px] border-t-2 border-l-2" : "rounded-[10px] border-2"}`}>
                <img src={src} width={1440} height={900} loading="lazy" alt={alt} className="block h-auto w-full max-md:w-[680px] max-md:max-w-none" />
            </div>
        </div>
        <figcaption className="text-base">{caption}</figcaption>
    </figure>
);

export default CaseStudy;
