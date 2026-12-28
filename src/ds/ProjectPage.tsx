import { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { PROJECTS } from "../Home/content";
import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";

/** The project after this one on the home page, going back to the first after the last. */
const useNextProject = () => {
    const { pathname } = useLocation();
    const linked = PROJECTS.filter(({ link }) => link);
    return linked[(linked.findIndex(({ link }) => link === pathname) + 1) % linked.length];
};

/** The frame of every project page. Its children sit on a grid of 8 columns, or 16 on larger screens. */
const ProjectPage = ({ children }: { children: ReactNode }) => {
    const next = useNextProject();
    return (
        <>
            <SiteNav />
            <main className="grid grid-cols-8 md:grid-cols-16 gap-y-16 md:gap-y-24 w-full pb-20 md:pb-28 bg-page text-body font-albert text-base md:text-xl">
                {children}
                <div className="col-span-full max-md:px-6 md:col-span-10 md:col-start-4 flex flex-col gap-3">
                    <p>Next project</p>
                    <Link to={next.link!} className="self-start font-averia-serif text-4xl md:text-6xl tracking-tight text-ink hover:text-accent transition-colors">
                        {next.title}
                    </Link>
                </div>
            </main>
            <SiteFooter />
        </>
    );
};

export default ProjectPage;
