import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { motion, useInView, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { PINWHEEL } from "../../ds/shapes";
import { mask } from "./GlassPinwheel";
import "./About.css";

/** Where the beam starts, before it swings down to my job. */
const RESTING_ANGLE = -28;

/** The photo in a glass pinwheel. Its lighthouse throws a beam at where I work now, and the pinwheel turns with it like a gear. */
const About = () => {
    const photo = useRef<HTMLDivElement>(null);
    const lantern = useRef<HTMLElement>(null);
    const job = useRef<HTMLDivElement>(null);
    const seen = useInView(photo, { once: true, amount: 0.6 });
    const still = useReducedMotion();

    const angle = useSpring(RESTING_ANGLE, { stiffness: 38, damping: 13, mass: 1.1 });
    const turn = useTransform(angle, (a) => a * -1.5);
    const upright = useTransform(turn, (a) => -a);

    useEffect(() => {
        if (!seen) return;
        const aim = () => {
            const from = lantern.current!.getBoundingClientRect();
            const name = job.current!.querySelector("a")!.getBoundingClientRect();
            const to = (Math.atan2(name.top + name.height / 2 - from.top, name.left + name.width / 2 - from.left) * 180) / Math.PI;
            if (still) angle.jump(to);
            else angle.set(to);
        };
        aim();
        const resized = new ResizeObserver(aim);
        resized.observe(job.current!);
        return () => resized.disconnect();
    }, [angle, seen, still]);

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

                    <div className={`about-now${seen ? " lit" : ""}`} ref={job}>
                        <p>Where I work now</p>
                        <h3><Link to="/jurisphere-assistant">Jurisphere</Link></h3>
                        <p><b>Design Engineer</b>, since April 2026</p>
                        <p>Legal AI. I do the UI, UX, design system and most of the frontend.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
