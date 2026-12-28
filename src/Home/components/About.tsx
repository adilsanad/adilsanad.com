import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { PINWHEEL } from "../../ds/shapes";
import { mask } from "./GlassPinwheel";
import "./About.css";

const JOBS = [
    { company: "Jurisphere", role: "Design Engineer", years: "2026 to now", note: "Legal AI. I do the UI, UX, design system and most of the frontend." },
    { company: "CreatoRain", role: "Product Engineer", years: "2025 to 2026", note: "Influencer marketing, as the only product designer and frontend dev." },
    { company: "AnswersAi", role: "Product Designer", years: "2024 to 2025", note: "I rebuilt the core web app. The company was acquired by Quizlet." },
    { company: "Ozibook", role: "UX Designer", years: "2022 to 2023", note: "EdTech, while I was still at college." },
];

/** Where the beam starts, before it swings down to the first job. */
const RESTING_ANGLE = -28;

/** The photo in a glass pinwheel. Its lighthouse throws a beam at one of my jobs, and the pinwheel turns with it like a gear. */
const About = () => {
    const photo = useRef<HTMLDivElement>(null);
    const lantern = useRef<HTMLElement>(null);
    const jobs = useRef<HTMLUListElement>(null);
    const [lit, setLit] = useState(0);
    const seen = useInView(photo, { once: true, amount: 0.6 });
    const still = useReducedMotion();

    const angle = useSpring(RESTING_ANGLE, { stiffness: 38, damping: 13, mass: 1.1 });
    const turn = useTransform(angle, (a) => a * -1.5);
    const upright = useTransform(turn, (a) => -a);

    const aim = useCallback(() => {
        const from = lantern.current?.getBoundingClientRect();
        const name = jobs.current?.children[lit]?.querySelector("h4")?.getBoundingClientRect();
        if (!from || !name) return;
        const to = (Math.atan2(name.top + name.height / 2 - from.top, name.left + name.width / 2 - from.left) * 180) / Math.PI;
        if (still) angle.jump(to);
        else angle.set(to);
    }, [angle, lit, still]);

    useEffect(() => {
        if (!seen) return;
        aim();
        const resized = new ResizeObserver(aim);
        resized.observe(jobs.current!);
        return () => resized.disconnect();
    }, [aim, seen]);

    // With no pointer to follow, the beam follows the scroll.
    useEffect(() => {
        if (window.matchMedia("(hover: hover)").matches) return;
        const rows = [...jobs.current!.children];
        const middle = new IntersectionObserver(
            (entries) => entries.forEach(({ isIntersecting, target }) => isIntersecting && setLit(rows.indexOf(target))),
            { rootMargin: "-55% 0px -44% 0px" }
        );
        rows.forEach((row) => middle.observe(row));
        return () => middle.disconnect();
    }, []);

    return (
        <section className="about-me" id="aboutme">
            <div className="about-layout">
                <div className="about-photo" ref={photo}>
                    <i className="about-shadow" aria-hidden="true" />
                    <i className="about-lantern" ref={lantern} aria-hidden="true">
                        <motion.i className={`about-beam${seen ? " on" : ""}`} style={{ rotate: angle }} />
                    </i>
                    <svg className="about-gear" viewBox="-2 -2 518 537" aria-hidden="true">
                        <path d={PINWHEEL} vectorEffect="non-scaling-stroke" />
                    </svg>
                    <motion.div className="about-wheel" style={{ rotate: turn }}>
                        <svg className="about-glass" viewBox="-2 -2 518 537" aria-hidden="true">
                            <defs>
                                <path id="about-shape" d={PINWHEEL} />
                                <clipPath id="about-inside"><use href="#about-shape" /></clipPath>
                                <filter id="about-soft" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="6" /></filter>
                                <linearGradient id="about-sheen" x1=".1" y1="0" x2=".9" y2="1">
                                    <stop />
                                    <stop offset=".36" stopOpacity="0" />
                                    <stop offset=".7" stopOpacity="0" />
                                    <stop offset="1" />
                                </linearGradient>
                            </defs>
                            <use className="fill" href="#about-shape" />
                            <g clipPath="url(#about-inside)" fill="none">
                                <use className="glow" href="#about-shape" filter="url(#about-soft)" />
                                <use href="#about-shape" fill="url(#about-sheen)" />
                                <use className="rim" href="#about-shape" />
                            </g>
                            <use className="edge" href="#about-shape" />
                        </svg>
                        <div className="about-window" style={{ mask, WebkitMask: mask }}>
                            <motion.img
                                src="/landing/me.webp"
                                alt="Adil smiling and giving a thumbs up in front of a red and white lighthouse"
                                width={1200}
                                height={2099}
                                draggable={false}
                                style={{ rotate: upright }}
                            />
                        </div>
                    </motion.div>
                </div>

                <div className="about-words">
                    <h2>About (me)</h2>
                    <p>I'm Adil Sanad, a design engineer based out of Bangalore, India. I graduated in Computer Science and Engineering from NIT Jalandhar, Punjab.</p>
                    <p>As a product designer with dev chops, I am able to coordinate much more closely between both design and dev teams. I speak English, Malayalam, Hindi and a fair bit of TypeScript.</p>

                    <h3>Where I've worked</h3>
                    <ul ref={jobs} onPointerLeave={(e) => e.pointerType === "mouse" && setLit(0)}>
                        {JOBS.map(({ company, role, years, note }, index) => (
                            <li key={company} className={index === lit ? "lit" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setLit(index)}>
                                <h4>{company}</h4>
                                <span className="role">{role}</span>
                                <span className="years">{years}</span>
                                <p>{note}</p>
                            </li>
                        ))}
                    </ul>
                    <p className="more">The rest is in <a href="/AdilCV2.pdf" target="_blank" rel="noopener noreferrer">my resume</a>.</p>
                </div>
            </div>
        </section>
    );
};

export default About;
