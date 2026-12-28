import { PINWHEEL } from "../shapes";

const About = () => (
    <>
        <section className="about" id="aboutme">
            <svg viewBox="0 0 514 533" role="img" aria-label="Adil smiling and giving a thumbs up in front of a red and white lighthouse">
                <clipPath id="about-cut"><path d={PINWHEEL} /></clipPath>
                <image href="/landing/me.webp" x="-60" y="-235" width="640" height="1120" preserveAspectRatio="xMidYMin slice" clipPath="url(#about-cut)" />
            </svg>
            <h2>About (me)</h2>
            <p>I'm Adil Sanad, a design engineer based out of Bangalore, India. I graduated in Computer Science and Engineering from NIT Jalandhar, Punjab.</p>
            <p>As a product designer with dev chops, I am able to coordinate much more closely between both design and dev teams.</p>
        </section>
        <footer id="contact">
            <ul>
                <li><a href="mailto:adilsanad059@gmail.com">adilsanad059@gmail.com</a></li>
                <li><a href="https://www.linkedin.com/in/adilsanad/">LinkedIn</a></li>
                <li><a href="https://www.behance.net/adilsanad">Behance</a></li>
            </ul>
            <p><s>made</s> refactored by <em>yours truly</em></p>
            <small>© 2026 adil</small>
        </footer>
    </>
);

export default About;
