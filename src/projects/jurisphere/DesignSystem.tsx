import { CSSProperties, useState } from "react";
import { Column, Cover, DesignBrief, ProblemCard, ProjectHeader, ProjectPage, Screen, Screens } from "../../ds";
import "./caseStudy.css";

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
    { name: "Primary action", use: "Main call to action", style: { background: "#162441", color: "#fdfdfd" } },
    { name: "Inset surface", use: "Nested content areas", style: { background: "#f5f4f3", color: "#3f3f3f" } },
    { name: "Warning", use: "Needs attention", style: { background: "#fff3e3", color: "#834000", border: "1px solid #d08200" } },
];

const APPS = [
    { name: "Web app", use: "Core platform" },
    { name: "Word add-in", use: "Review and drafting in Word" },
    { name: "Translation app", use: "Legal document translation" },
];

/** Three semantic colours, and the three apps that share them. */
const Tokens = () => (
    <div className="flex flex-col gap-4 max-md:mx-6 p-6 md:p-12 rounded-[16px] bg-tint text-base">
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
                <div key={name} className="p-6 rounded-[12px] border border-accent-soft bg-page">
                    <b className="block font-medium text-lg text-ink">{name}</b>
                    {use}
                </div>
            ))}
        </div>
        <p className="pt-2">One set of tokens, shared across all three products.</p>
    </div>
);

const MENUS = [
    { src: "/jurisphere/s-menu.svg", alt: "Dropdown menu with grouped commands and shortcuts" },
    { src: "/jurisphere/s-combo.svg", alt: "Searchable list with checkboxes" },
    { src: "/jurisphere/s-pop.svg", alt: "Popover with grouped projects" },
];

const Menus = () => (
    <div className="max-md:mx-6 p-4 md:p-8 rounded-[16px] bg-sky">
        {/* The drawings have this pale blue behind them. */}
        <div className="grid md:grid-cols-3 rounded-[10px] overflow-hidden border-2 border-line bg-[#f1f5fe]">
            {MENUS.map((menu) => (
                <img key={menu.src} {...menu} loading="lazy" className="w-full aspect-square object-cover" />
            ))}
        </div>
    </div>
);

const DesignSystem = () => (
    <ProjectPage>
        <ProjectHeader
            org="Jurisphere"
            title="Jolly DS"
            subtitle="2026 · Shipped"
            badges={[
                { label: "Design System", color: "orange" },
                { label: "React", color: "red" },
                { label: "Shipped", color: "green" },
            ]}
            description="Jolly DS is Jurisphere’s design system, shared across its web app, Word add-in and translation app. I started it in April 2026 and was the main contributor, designing the components and building them in React alongside the engineering team."
            details={[
                { label: "Role", value: "Design engineer" },
                { label: "Tools", value: <p>React, TypeScript, Tailwind CSS, <br className="max-md:hidden" /> Radix UI, Storybook</p> },
                { label: "When", value: "April to December 2026" },
            ]}
        />
        <Cover><ThemeBoard /></Cover>
        <Column>
            <p>The product relied on a mix of a third-party component library and one-off styles, which led to inconsistencies across screens and gaps between design and code. Feature work couldn’t be paused for a rebuild, so the system was rolled out incrementally, starting with Parallel Review.</p>
            <ProblemCard>How can we establish a shared visual language across three products without slowing down development?</ProblemCard>
        </Column>
        <DesignBrief
            items={[
                { title: "Tokens", description: "Semantic tokens for colour, typography, spacing, elevation and motion, with support for light and dark themes." },
                { title: "Components", description: "Around 50 components, from forms and menus to navigation and data display, each documented in Storybook." },
                { title: "Migration", description: "The product moved to the new visual language in July, with legacy tokens supported until every screen was migrated. Automated checks now prevent them from being reintroduced." },
            ]}
        />
        <Screens>
            <Screen title="Semantic Tokens" description="Tokens are named by purpose rather than value, which allows the same components to adapt across themes and products.">
                <Tokens />
            </Screen>
            <Screen title="Menus &amp; Popovers" description="Several overlapping menu patterns were consolidated into a small set with clear usage guidelines: dropdowns for simple lists, and popovers for richer content such as search. Accessibility was a priority, with keyboard and screen reader support built in through Radix UI.">
                <Menus />
            </Screen>
        </Screens>
    </ProjectPage>
);

export default DesignSystem;
