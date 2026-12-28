import { CSSProperties, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { HashLink } from "react-router-hash-link";
import { FIRST_IMAGES, FLOATING, JOB_TITLES, LATER_IMAGES, PROJECTS, Project } from "./content";
import { LOGO } from "./shapes";
import { Landing, startLanding } from "./landing";
import { preload, preloadWhenIdle } from "../utils/preload";
import GlassPinwheel from "./components/GlassPinwheel";
import OuterGears from "./components/OuterGears";
import About from "./components/About";
import "./landing.css";

/** Stays true after the first load, so coming back to the home page skips the loader. */
let hasLoaded = false;

/** CSS custom properties, which React's style type doesn't know about. */
const vars = (values: Record<`--${string}`, string>) => values as CSSProperties;

const useReducedMotion = () => {
    const query = "(prefers-reduced-motion: reduce)";
    const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);
    useEffect(() => {
        const media = window.matchMedia(query);
        const update = () => setReduced(media.matches);
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);
    return reduced;
};

const Nav = () => (
    <nav className="bar in" style={vars({ "--d": "1.8s" })} aria-label="Main">
        <Link className="logo" to="/" aria-label="Back to top">
            <svg viewBox="0 0 29 40" aria-hidden="true">
                <path fillRule="evenodd" d={LOGO} />
            </svg>
        </Link>
        <div className="pill">
            <HashLink smooth to="/#work">Work</HashLink>
            <HashLink smooth to="/#aboutme">About</HashLink>
            <HashLink smooth to="/#contact">Contact</HashLink>
        </div>
        <a className="pill resume" href="/AdilCV2.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
    </nav>
);

const mountColours = ([top, bottom]: Project["mount"]) => vars({ "--mount": `linear-gradient(${top}, ${bottom})`, "--glow": bottom });

/** A project's screen on its coloured card. */
const Card = ({ project: { image }, alt }: { project: Project; alt: string }) => (
    <div className="pic">
        <img src={image} alt={alt} draggable={false} />
    </div>
);

/** A project screen that floats in the hero, then drops into the row below. */
const Tile = ({ project, index }: { project: Project; index: number }) => {
    const { title, org, year, description, link, mount } = project;
    const style = mountColours(mount);
    const floats = index < FLOATING;
    const content = (
        <>
            <div className="frame in" style={vars({ "--d": floats ? `${1 + index * 0.16}s` : "0s" })}>
                {floats && <div className="shade" />}
                <Card project={project} alt={`${title} for ${org}`} />
            </div>
            <span className="cap">
                <b>
                    {title}
                    <small>{org}, {year}</small>
                </b>
                <span>{description}</span>
            </span>
        </>
    );
    return link ? (
        <Link className="tile" to={link} style={style} draggable={false}>{content}</Link>
    ) : (
        <div className="tile" style={style}>{content}</div>
    );
};

/** The plain version of the row, for people who ask their device for less motion. */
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
    const reducedMotion = useReducedMotion();

    const landing = useRef<Landing | null>(null);
    const [returning] = useState(hasLoaded);
    const [ready, setReady] = useState(hasLoaded);

    useEffect(() => {
        landing.current = startLanding(root.current!, { still: reducedMotion, loading: !hasLoaded });
        return () => landing.current?.stop();
    }, [reducedMotion]);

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
        <div className={`landing${ready ? " ready" : ""}${returning ? " returning" : ""}`} ref={root} aria-busy={!ready}>
            {!ready && <span className="sr-only" role="status">Loading</span>}
            <Nav />
            <div className="aurora in" aria-hidden="true"><i /><i /><i /></div>
            {!reducedMotion && <div className="aurora behind-row" aria-hidden="true"><i /><i /><i /></div>}

            <section className={reducedMotion ? "track plain" : "track"}>
                {reducedMotion && <OuterGears />}
                {!reducedMotion && (
                    <>
                        <i className="row-start" id="work" />
                        <div className="stage">
                            <OuterGears />
                            {PROJECTS.map((project, index) => (
                                <Tile key={project.title} project={project} index={index} />
                            ))}
                            {PROJECTS.slice(0, FLOATING).map(({ title, org }, index) => (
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
                            Hi, I'm <img src="/landing/face.webp" alt="" /> Adil Sanad.
                        </p>
                        <h1 className="sr-only">Adil Sanad, design engineer</h1>
                        <button type="button" className="wheel in" style={vars({ "--d": ".8s" })} aria-label="Show the next job title">
                            <span className="drum" aria-hidden="true">
                                {JOB_TITLES.map((title) => (
                                    <span key={title}><b>{title}</b></span>
                                ))}
                            </span>
                        </button>
                        <p className="blurb in" style={vars({ "--d": "1.1s" })}>
                            Design engineer. I design and ship user-facing products <span className="whitespace-nowrap">end-to-end</span>, from research to React.
                        </p>
                    </div>
                </div>
            </section>

            {reducedMotion && <ProjectGrid />}
            <About />
        </div>
    );
}

export default Home;
