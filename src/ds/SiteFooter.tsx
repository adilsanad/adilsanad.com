import { BehanceIcon, LinkedInIcon, MailIcon } from "./icons";

const LINKS = [
    { label: "adilsanad059@gmail.com", href: "mailto:adilsanad059@gmail.com", Icon: MailIcon },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adilsanad/", Icon: LinkedInIcon },
    { label: "Behance", href: "https://www.behance.net/adilsanad", Icon: BehanceIcon },
];

/** The footer on every page. */
const SiteFooter = () => (
    <footer id="contact" className="relative z-2 w-full bg-tint font-albert text-base text-body">
        <div className="flex max-md:flex-col gap-x-12 gap-y-8 md:items-center justify-between max-w-[1240px] mx-auto px-6 md:px-12 py-12 md:py-14">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 font-semibold text-ink">
                {LINKS.map(({ label, href, Icon }) => (
                    <li key={label}>
                        <a className="flex items-center gap-2.5 py-2 hover:text-accent-strong transition-colors" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                            <Icon className="h-[1.05em] text-accent" />
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
            <div className="md:text-right">
                <p className="font-averia-serif text-xl">
                    <s className="opacity-75">made</s> refactored by <em className="text-accent-strong">yours truly</em>
                </p>
                <small className="text-[15px]">© 2026 adil</small>
            </div>
        </div>
    </footer>
);

export default SiteFooter;
