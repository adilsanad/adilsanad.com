import { CSSProperties, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { FIRST_IMAGES, FLOATING, JOB_TITLES, LATER_IMAGES, PROJECTS, Project } from "./content";
import { nextPalette, SiteFooter, SiteNav } from "../ds";
import { Landing, startLanding, View } from "./landing";
import { preload, preloadWhenIdle } from "../utils/preload";
import GlassPinwheel from "./components/GlassPinwheel";
import OuterGears from "./components/OuterGears";
import ViewToggle from "./components/ViewToggle";
import About from "./components/About";
import "./landing.css";

/** Stays true after the first load, so coming back to the home page skips the loader. */
let hasLoaded = false;
/** The layout last chosen for the work, so it is the same on the way back from a project. */
let lastView: View = "row";

/** CSS custom properties, which React's style type doesn't know about. */
const vars = (values: Record<`--${string}`, string>) => values as CSSProperties;

const useMedia = (query: string) => {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
    useEffect(() => {
        const media = window.matchMedia(query);
        const update = () => setMatches(media.matches);
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, [query]);
    return matches;
};

/** Phones, either way up. The row needs more room than this, so the work becomes a column. */
const SMALL_SCREEN = "(max-width: 767px), (max-height: 500px)";
/** How many projects float in the hero there. */
const FLOATING_SMALL = 3;

const mountColours = ([top, bottom]: Project["mount"]) => 
    vars({ "--mount": `linear-gradient(${top}, ${bottom})`, "--mount-top": top, "--mount-bottom": bottom });

/** A project's screen on its coloured card. */
const Card = ({ project: { image }, alt }: { project: Project; alt: string }) => (
    <div className="pic">
        <img src={image} alt={alt} draggable={false} />
    </div>
);

/** A project screen that floats in the hero, then drops into the row below. Above a column it only floats, and the column has the caption. */
const Tile = ({ project, index, inRow }: { project: Project; index: number; inRow: boolean }) => {
    const { title, org, year, description, link, mount } = project;
    const style = mountColours(mount);
    const floats = index < FLOATING;
    const content = (
        <>
            <div className="frame in" style={vars({ "--d": floats ? `${1 + index * 0.16}s` : "0s" })}>
                {floats && <div className="shade" />}
                <Card project={project} alt={`${title} for ${org}`} />
            </div>
            {inRow && (
                <span className="cap">
                    <b>
                        {title}
                        <small>{org}, {year}</small>
                    </b>
                    <span>{description}</span>
                </span>
            )}
        </>
    );
    // The column lists the same projects, so these are left out of the tab order and for screen readers.
    const repeated = inRow ? {} : { tabIndex: -1, "aria-hidden": true };
    return link ? (
        <Link className="tile" to={link} style={style} draggable={false} {...repeated}>{content}</Link>
    ) : (
        <div className="tile" style={style} {...repeated}>{content}</div>
    );
};

/** Adil's photo. Clicking it changes the colours of the whole site. */
const Face = () => (
    <button
        type="button"
        className="face"
        aria-label="Change the site's colours"
        title="Try another colour"
        onClick={({ currentTarget }) => {
            const { left, top, width, height } = currentTarget.getBoundingClientRect();
            nextPalette(left + width / 2, top + height / 2);
        }}
    >
        <img src="/landing/face-cutout.webp" alt="" draggable={false} />
    </button>
);

/** The work as an ordinary list: a column on phones, and a grid for people who ask their device for less motion. */
const ProjectGrid = () => (
    <section className="work" id="work">
        <h2>Selected work</h2>
        <div className="projects">
            {PROJECTS.map((project) => {
                const { title, org, year, description, link, mount } = project;
                const style = mountColours(mount);
                const content = (
                    <>
                        <Card project={project} alt="" />
                        <h3>{title}</h3>
                        <small>{org}, {year}</small>
                        <p>{description}</p>
                    </>
                );
                return link ? <Link key={title} to={link} style={style}>{content}</Link> : <div key={title} style={style}>{content}</div>;
            })}
        </div>
    </section>
);

function Home() {
    const root = useRef<HTMLDivElement>(null);
    const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
    const small = useMedia(SMALL_SCREEN);
    const inRow = !reducedMotion && !small;
    const floating = small ? FLOATING_SMALL : FLOATING;

    const landing = useRef<Landing | null>(null);
    const [view, setView] = useState(lastView);
    const changeView = (next: View) => {
        lastView = next;
        setView(next);
        landing.current?.setView(next);
    };
    const [returning] = useState(hasLoaded);
    const [ready, setReady] = useState(hasLoaded);

    useEffect(() => {
        const card = landing.current?.card() ?? null;
        landing.current = startLanding(root.current!, { still: reducedMotion, loading: !hasLoaded, column: small, card, view: lastView });
        return () => landing.current?.stop();
    }, [reducedMotion, small]);

    // The glass is the loader: it spins small until everything is here, then opens into the hero.
    useEffect(() => {
        if (hasLoaded) return;
        let mounted = true;
        document.documentElement.style.overflow = "hidden";
        const unlock = () => {
            document.documentElement.style.overflow = "";
        };
        preload({ images: FIRST_IMAGES, atLeast: 900, onProgress: (share) => landing.current?.progress(share) }).then(() => {
            if (!mounted) return;
            hasLoaded = true;
            unlock();
            landing.current?.open();
            setReady(true);
            preloadWhenIdle(LATER_IMAGES);
        });
        return () => {
            mounted = false;
            unlock();
        };
    }, []);

    return (
        <div className={`landing${ready ? " ready" : ""}${returning ? " returning" : ""}${small ? " small" : ""}`} ref={root} aria-busy={!ready}>
            {!ready && <span className="sr-only" role="status">Loading</span>}
            <SiteNav className="in" style={vars({ "--d": "1.8s" })} />
            <canvas className="aurora in" aria-hidden="true" />
            {inRow && <canvas className="aurora behind-row" aria-hidden="true" />}

            <section className={inRow ? "track" : "track plain"}>
                {reducedMotion && <OuterGears />}
                {!reducedMotion && (
                    <>
                        {inRow && <i className="row-start" id="work" />}
                        <div className="stage">
                            <OuterGears />
                            {inRow && <ViewToggle view={view} onChange={changeView} />}
                            {(inRow ? PROJECTS : PROJECTS.slice(0, floating)).map((project, index) => (
                                <Tile key={project.title} project={project} index={index} inRow={inRow} />
                            ))}
                            {PROJECTS.slice(0, floating).map(({ title, org }, index) => (
                                <div key={title} className="label" aria-hidden="true">
                                    <span className="in" style={vars({ "--d": `${1.3 + index * 0.16}s` })}><b>{title}</b> <span>{org}</span></span>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                <div className="hero">
                    <GlassPinwheel />
                    <div className="words">
                        <p className="hi in" style={vars({ "--d": ".6s" })}>
                            Hi, I'm <Face /> Adil Sanad.
                        </p>
                        <h1 className="sr-only">Adil Sanad, design engineer</h1>
                        <button type="button" className="wheel in" style={vars({ "--d": ".8s" })} aria-label="Show the next job title">
                            <span className="drum" aria-hidden="true">
                                {JOB_TITLES.map((title) => (
                                    <span key={title}><b>{title}</b></span>
                                ))}
                            </span>
                        </button>
                        <div className="blurb in" style={vars({ "--d": "1.1s" })}>
                            <p className="lead">I design it, build it, then move it <span className="nudge">two pixels to the left.</span></p>
                            <p className="now">Currently designing legal AI at <Link to="/jurisphere-assistant">Jurisphere</Link></p>
                        </div>
                    </div>
                </div>
            </section>

            {!inRow && <ProjectGrid />}
            <About />
            <SiteFooter />
        </div>
    );
}

export default Home;
