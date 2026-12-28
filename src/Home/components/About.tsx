import { Link } from "react-router";
import { PINWHEEL } from "../../ds/shapes";
import { mask } from "./GlassPinwheel";
import "./About.css";

const About = () => (
    <section className="about-me" id="aboutme">
        <div className="about-layout">
            <div className="about-photo">
                <i className="about-shadow" aria-hidden="true" />
                <svg className="about-gear" viewBox="-2 -2 518 537" aria-hidden="true">
                    <path d={PINWHEEL} vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="about-wheel">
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
                        <img
                            src="/landing/me.webp"
                            alt="Adil smiling and giving a thumbs up in front of a red and white lighthouse"
                            width={1200}
                            height={2099}
                            draggable={false}
                        />
                    </div>
                </div>
            </div>

            <div className="about-words">
                <h2>About (me)</h2>
                <p>I'm Adil Sanad, a design engineer based out of Bangalore, India. I graduated in Computer Science and Engineering from NIT Jalandhar, Punjab.</p>
                <p>As a product designer with dev chops, I am able to coordinate much more closely between both design and dev teams. I speak English, Malayalam, Hindi and a fair bit of TypeScript.</p>

                <div className="about-now">
                    <p>Where I work now</p>
                    <h3><Link to="/jurisphere-assistant">Jurisphere</Link></h3>
                    <p><b>Design Engineer</b>, since April 2026</p>
                    <p>Legal AI. I handle UI, UX and the design system, and work on frontend.</p>
                </div>
            </div>
        </div>
    </section>
);

export default About;
