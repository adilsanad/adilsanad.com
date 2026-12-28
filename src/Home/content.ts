export interface Project {
    title: string;
    org: string;
    year: string;
    description: string;
    /** Screens on a transparent background, with space around them for the card to show. */
    image: string;
    /** Left out while the case study is still being written. */
    link?: string;
    /** Top and bottom colour of the card behind the screen. */
    mount: [string, string];
}

export const PROJECTS: Project[] = [
    {
        title: "Unified Assistant",
        org: "Jurisphere",
        year: "2026",
        description: "An AI workspace that brings legal research, review and drafting into one conversation, with every answer linked to its sources.",
        image: "/jurisphere/thumb-assistant.svg",
        link: "/jurisphere-assistant",
        mount: ["#8fa6d8", "#24386b"],
    },
    {
        title: "Jolly DS",
        org: "Jurisphere",
        year: "2026",
        description: "A design system of shared tokens and React components, used across Jurisphere’s web app, Word add-in and translation app.",
        image: "/jurisphere/thumb-system.svg",
        link: "/jurisphere-design-system",
        mount: ["#f8dcc2", "#ee9a5f"],
    },
    {
        title: "Parallel Review",
        org: "Jurisphere",
        year: "2026",
        description: "A bulk contract review tool, redesigned as an interactive table within the AI assistant.",
        image: "/jurisphere/thumb-parallel.svg",
        link: "/jurisphere-parallel-review",
        mount: ["#cfe3d6", "#6fa88a"],
    },
    {
        title: "Client Dashboard",
        org: "CreatoRain",
        year: "2025-26",
        description: "A campaign management platform enabling restaurant brands to discover, manage, and collaborate with food & lifestyle influencers.",
        image: "/landing/client.svg",
        link: "/creatorain-dashboard",
        mount: ["#d1e0f2", "#5083bd"],
    },
    {
        title: "Marketing Website",
        org: "CreatoRain",
        year: "2025-26",
        description: "A conversion-focused marketing site communicating a complex influencer marketing product to busy restaurant operators.",
        image: "/landing/landing.svg",
        link: "/creatorain-website",
        mount: ["#7085a7", "#2c3441"],
    },
    {
        title: "Website Refresh",
        org: "AnswersAi",
        year: "2024",
        description: "A brand new marketing site revamp, focusing on modern design principles and better performance.",
        image: "/landing/aaisite.svg",
        link: "/aai-website-refresh",
        mount: ["#e6dbfb", "#b697ef"],
    },
    {
        title: "Pagr",
        org: "KIOXIA Hackcellence Fest",
        year: "2023",
        description: "A connected, user-centric business directory app for the MEA region, designed with my team for KIOXIA Toshiba's Hackcellence Fest.",
        image: "/landing/pagr.svg",
        link: "/pagr",
        mount: ["#fbdddb", "#ef9797"],
    },
    {
        title: "Webapp Revamp",
        org: "AnswersAi",
        year: "2024-25",
        description: "A complete UI and UX overhaul of an AI webapp, giving it a distinct visual identity and a clearer hierarchy.",
        image: "/landing/aaiapp.svg",
        link: "/aai-webapp-revamp",
        mount: ["#e6dbfb", "#b697ef"],
    },
    {
        title: "Creator App",
        org: "CreatoRain",
        year: "2025-26",
        description: "A mobile-first app for food & lifestyle creators to discover campaigns, submit content, and manage brand collaborations. Case study coming soon.",
        image: "/landing/creator.svg",
        mount: ["#172d4f", "#3567b5"],
    },
];

/** How many projects float in the hero before they drop into the row. */
export const FLOATING = 5;

/** What the first screen shows, loaded before the page opens. */
export const FIRST_IMAGES = ["/landing/face.webp", "/landing/face-cutout.webp", ...PROJECTS.slice(0, FLOATING).map(({ image }) => image)];

/** Fetched quietly once the page is up: the rest of the home page, then the large images at the top of the case studies. */
export const LATER_IMAGES = [
    ...PROJECTS.slice(FLOATING).map(({ image }) => image),
    "/landing/me.webp",
    "/jurisphere/j-home.svg",
    "/jurisphere/s-board-light.svg",
    "/jurisphere/s-board-dark.svg",
    "/jurisphere/p-table.svg",
];

export const JOB_TITLES = [
    "design engineer",
    "product designer",
    "front-end dev",
    "pixel perfectionist",
    "maker of things",
    "ctrl+z enthusiast",
    "caffeine cultivator",
    "div whisperer",
    "will refactor for fun",
];
