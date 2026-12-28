import { Link } from "react-router";
import "./About.css";

const About = () => (
    <section className="about-me" id="aboutme">
        <div className="about-layout">
            <h2>About (me)</h2>
            <div className="about-words">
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
