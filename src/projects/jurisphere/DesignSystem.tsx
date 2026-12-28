import { CSSProperties, useState } from "react";
import { Column, Cover, DesignBrief, Picture, ProblemCard, ProjectHeader, ProjectPage, Screen, Screens, Shot } from "../../ds";
import "./caseStudy.css";

/** The same components in both themes, with a divider to drag between them. */
const ThemeBoard = () => {
    const [split, setSplit] = useState(() => (matchMedia("(max-width: 767px)").matches ? 50 : 56));
    const [touched, setTouched] = useState(false);

    return (
        <div className="theme-board" style={{ "--x": `${split}%` } as CSSProperties}>
            <Picture src="/jurisphere/s-board-light.svg" phone="/jurisphere/s-board-light-m.svg" width={1440} height={900} alt="Component board in the light theme: menus, buttons, status messages, a chart, checkboxes and form fields" />
            <Picture src="/jurisphere/s-board-dark.svg" phone="/jurisphere/s-board-dark-m.svg" width={1440} height={900} alt="The same component board in the dark theme" />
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

/** The families of colour, blended into each other. The exact values stay with Jurisphere. */
const COLOURS = [
    { name: "Surfaces", use: "Pages, cards and nested areas", blend: "#fbfaf9, #efece8 40%, #c9c3bb 72%, #8d867d", ink: "#2f2f2f" },
    { name: "Actions", use: "Buttons, links and selection", blend: "#1a2a50, #2c4a8c 40%, #6d92e0 78%, #a9c2f6", ink: "#ffffff" },
    { name: "Status", use: "Success, warning and error", blend: "#dcf3de, #e9f2d0 30%, #fbe9c6 58%, #f8d3c8", ink: "#3f3f3f" },
    { name: "Data", use: "Charts and tags", blend: "#c3cfec, #d3c9ea 30%, #ebcdd6 54%, #f1dcc4 76%, #cfe3d6", ink: "#3f3f3f" },
];

const APPS = [
    { name: "Web app", use: "Core platform" },
    { name: "Word add-in", use: "Review and drafting in Word" },
    { name: "Translation app", use: "Legal document translation" },
];

/** The colour families, and the three apps that share them. */
const Tokens = () => (
    <div className="flex flex-col gap-4 max-md:mx-6 p-6 md:p-12 rounded-[16px] bg-tint text-base">
        <div className="grid md:grid-cols-2 gap-4">
            {COLOURS.map(({ name, use, blend, ink }) => (
                <div key={name} className="flex flex-col min-h-40 md:min-h-52 p-6 rounded-[12px]" style={{ background: `linear-gradient(112deg in oklab, ${blend})`, color: ink }}>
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

const MOTIONS = [
    { name: "Fast", use: "Switches and hover states", kind: "switch" },
    { name: "Base", use: "Menus and tooltips", kind: "menu" },
    { name: "Slow", use: "Panels and dialogs", kind: "panel" },
];

/** The three speeds, each on something that uses it. They play on hover, or on a tap. */
const Motion = () => {
    const [on, setOn] = useState("");
    return (
        <div className="grid md:grid-cols-3 gap-4 max-md:mx-6 p-4 md:p-8 rounded-[16px] bg-sky">
            {MOTIONS.map(({ name, use, kind }) => (
                <button
                    key={kind}
                    type="button"
                    className={`motion-tile ${kind} ${on === kind ? "on" : ""}`}
                    aria-label={`${name}: ${use}. Play`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setOn(kind)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setOn("")}
                    onClick={() => setOn(on === kind ? "" : kind)}
                >
                    <span className="demo" aria-hidden="true">
                        <i><i /><i /><i /></i>
                    </span>
                    <span className="flex flex-col p-5">
                        <b className="font-medium text-lg text-ink">{name}</b>
                        {use}
                    </span>
                </button>
            ))}
        </div>
    );
};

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
            <Screen title="Colour" description="Colours are named by purpose rather than value, which allows the same components to adapt across themes and products.">
                <Tokens />
            </Screen>
            <Screen title="Typography" description="Inter is used across the interface, with EB Garamond for display text and documents. The whole scale can be adjusted from one setting, and respects the font size set in the user’s browser.">
                <Shot src="/jurisphere/s-type.svg" phone="/jurisphere/s-type-m.svg" alt="The type scale: display, title, heading, body, label and caption" />
            </Screen>
            <Screen title="Buttons &amp; Fields" description="Every state is defined within the component, from hover and focus to errors, so forms behave consistently across products.">
                <Shot src="/jurisphere/s-buttons.svg" phone="/jurisphere/s-buttons-m.svg" alt="Five kinds of button in their default, hover, focus and disabled states, and four sizes" caption="Button variants, states and sizes" />
                <Shot src="/jurisphere/s-fields.svg" phone="/jurisphere/s-fields-m.svg" alt="Text fields in their default, focus and error states, with a select, a date, a locked field, checkboxes, radio buttons and switches" caption="Fields and selection controls" />
            </Screen>
            <Screen title="Status &amp; Feedback" description="Legal work often involves long-running tasks. Progress, loading and empty states keep users informed, while alerts and labels share one set of status colours, always paired with an icon and text.">
                <Shot src="/jurisphere/s-status.svg" phone="/jurisphere/s-status-m.svg" alt="Success, information, warning and error alerts, status labels, a progress bar, a loading placeholder and an empty state" caption="Alerts, progress, loading and empty states" />
            </Screen>
            <Screen title="Menus &amp; Popovers" description="Several overlapping menu patterns were consolidated into a small set with clear usage guidelines: dropdowns for simple lists, and popovers for richer content such as search. Accessibility was a priority, with keyboard and screen reader support built in through Radix UI.">
                <Menus />
            </Screen>
            <Screen title="Motion" description="Motion is limited to a few shared speeds. Small controls respond quickly, while larger surfaces take slightly longer to settle into place.">
                <Motion />
            </Screen>
        </Screens>
    </ProjectPage>
);

export default DesignSystem;
