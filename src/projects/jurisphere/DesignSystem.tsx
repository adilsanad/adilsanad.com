import { CSSProperties, useState } from "react";
import CaseStudy from "./CaseStudy";

/** The same components in both themes, with a divider to drag between them. */
const ThemeBoard = () => {
    const [split, setSplit] = useState(56);
    const [touched, setTouched] = useState(false);

    return (
        <div className="theme-board" style={{ "--x": `${split}%` } as CSSProperties}>
            <img src="/jurisphere/s-board-light.svg" width={1440} height={900} alt="Component board in the light theme: menus, buttons, status messages, a chart, checkboxes and form fields" />
            <img src="/jurisphere/s-board-dark.svg" width={1440} height={900} alt="The same component board in the dark theme" />
            <input
                type="range"
                min={4}
                max={96}
                value={split}
                aria-label="Compare light and dark"
                onChange={(e) => {
                    setSplit(Number(e.target.value));
                    setTouched(true);
                }}
            />
            {!touched && <span>Drag to compare</span>}
        </div>
    );
};

const TOKENS = [
    { name: "Primary action", use: "The one button that moves the work forward.", style: { background: "#162441", color: "#fdfdfd" } },
    { name: "Inset surface", use: "Anything that sits inside a panel.", style: { background: "#f5f4f3", color: "#3f3f3f" } },
    { name: "Warning", use: "Needs a look before you carry on.", style: { background: "#fff3e3", color: "#834000", border: "1px solid #d08200" } },
];

const APPS = [
    { name: "Web app", use: "Where lawyers do most of their work" },
    { name: "Word add-in", use: "Review and drafting inside a document" },
    { name: "Translation app", use: "Translating legal documents" },
];

/** Three colours named for their job, and the three apps that read them. */
const Tokens = () => (
    <div className="flex flex-col gap-4 max-md:mx-6 p-6 md:p-12 rounded-[16px] bg-primary-200 text-base">
        <div className="grid md:grid-cols-3 gap-4">
            {TOKENS.map(({ name, use, style }) => (
                <div key={name} className="flex flex-col justify-between gap-8 md:min-h-44 p-6 rounded-[12px]" style={style}>
                    <b className="font-medium text-xl">{name}</b>
                    {use}
                </div>
            ))}
        </div>
        <div className="grid md:grid-cols-3 gap-4">
            {APPS.map(({ name, use }) => (
                <div key={name} className="p-6 rounded-[12px] border border-primary-300 bg-primary-100">
                    <b className="block font-medium text-lg text-neutral-900">{name}</b>
                    {use}
                </div>
            ))}
        </div>
        <p className="pt-2">Each value is defined once, and every app reads the same definition.</p>
    </div>
);

const MENUS = [
    { src: "/jurisphere/s-menu.svg", alt: "Dropdown menu with grouped commands and shortcuts" },
    { src: "/jurisphere/s-combo.svg", alt: "Searchable list with checkboxes" },
    { src: "/jurisphere/s-pop.svg", alt: "Popover with grouped projects" },
];

const Menus = () => (
    <div className="grid md:grid-cols-3 max-md:mx-6 p-4 md:p-6 rounded-[16px] bg-[#f1f5fe] border-2 border-neutral-100">
        {MENUS.map((menu) => (
            <img key={menu.src} {...menu} loading="lazy" className="w-full aspect-square object-cover" />
        ))}
    </div>
);

const DesignSystem = ({ isMobile }: { isMobile: boolean }) => (
    <CaseStudy
        isMobile={isMobile}
        header={{
            title: "Jolly DS",
            subtitle: "2026 · Shipped",
            badges: [
                { label: "Design System", color: "orange" },
                { label: "React", color: "red" },
                { label: "Shipped", color: "green" },
            ],
            description:
                "Jolly DS is Jurisphere’s design system: the shared tokens and components behind its web app, Word add-in and translation app. I started it in April 2026 and was its main contributor: I designed the components and built them in React, working with engineers who reviewed and extended it.",
            details: [
                { label: "Role", value: "Design engineer" },
                { label: "Tools", value: <p>React, TypeScript, Tailwind CSS, <br className="max-md:hidden" /> Radix UI, Storybook</p> },
                { label: "When", value: "April to December 2026" },
            ],
        }}
        cover={<ThemeBoard />}
        context={
            <p>Screens mixed a third-party component library with their own one-off values, and those didn’t always match the designs. Every new screen could add another variation. The product couldn’t pause for a rebuild, so the system had to arrive underneath it, one area at a time. Parallel Review went first.</p>
        }
        problem="How can three products share one look, without stopping work on any of them to get there?"
        brief={[
            { title: "Tokens", description: "A screen asks for “secondary text” or “warning border”, never for a shade of grey. Type, spacing, corners, shadows and motion follow the same idea." },
            { title: "Components", description: "Around fifty, from forms and menus to dialogs, navigation and data display. Each needs a live example in Storybook, so the library stays easy to browse." },
            {
                title: "Migration",
                description:
                    "In July the whole product moved to a new visual language. The old names kept working while each screen moved over. Then I removed them, and added checks that stop a retired or misspelled style before it ships.",
            },
        ]}
        screens={[
            {
                title: "Colours named for their job",
                description: "That’s what makes the dark theme work: the name stays the same and the value changes.",
                media: <Tokens />,
            },
            {
                title: "One rule for menus",
                description: (
                    <>
                        <p>Several kinds of menu had grown up side by side. I cut them to a small family with one rule: a dropdown for a plain list, a popover when the panel also holds something like search.</p>
                        <br />
                        <p>Most components are built on accessible open-source foundations, so keyboard and screen reader support comes with them.</p>
                    </>
                ),
                media: <Menus />,
            },
        ]}
        next={{ title: "Parallel Review", link: "/jurisphere-parallel-review" }}
    />
);

export default DesignSystem;
