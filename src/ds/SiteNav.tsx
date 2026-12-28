import { CSSProperties, useEffect, useState } from "react";
import { Link } from "react-router";
import { HashLink } from "react-router-hash-link";
import { LOGO } from "./shapes";
import ThemeToggle from "./ThemeToggle";
import "./SiteNav.css";

/** Shows at the top of the page and whenever you scroll back up. */
const useHiddenOnScroll = () => {
    const [hidden, setHidden] = useState(false);
    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = Math.max(0, window.scrollY);
            if (y < 24) setHidden(false);
            else if (Math.abs(y - last) < 6) return;
            else setHidden(y > last);
            last = y;
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return hidden;
};

/** The header on every page: logo, a glass pill of links, the theme switch and the resume. */
const SiteNav = ({ className = "", style }: { className?: string; style?: CSSProperties }) => {
    const hidden = useHiddenOnScroll();
    return (
        <nav className={`site-nav ${hidden ? "away" : ""} ${className}`} style={style} aria-label="Main">
            <Link className="logo" to="/" aria-label="Home">
                <svg viewBox="0 0 29 40" aria-hidden="true">
                    <path fillRule="evenodd" d={LOGO} />
                </svg>
            </Link>
            <div className="pill">
                <HashLink smooth to="/#work">Work</HashLink>
                <HashLink smooth to="/#aboutme">About</HashLink>
                <HashLink smooth to="/#contact">Contact</HashLink>
            </div>
            <ThemeToggle className="switch" />
            <a className="pill resume" href="/AdilCV2.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>
    );
};

export default SiteNav;
