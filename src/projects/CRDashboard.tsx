import { Column, Cover, DesignBrief, Picture, ProblemCard, ProjectHeader, ProjectPage, Screen, Screens, Shot } from "../ds";

const SCREENS = [
    {
        id: "campaign-wizard",
        title: "Campaign Creation Wizard",
        description: "A step-by-step guided flow that walks restaurant marketing teams through campaign setup — from selecting objectives and budgets to choosing influencer criteria and content requirements.",
        shot: { src: "/CRClient/wizard.png", phone: "/phone/cr-wizard.webp", alt: "Campaign wizard with the brand's details filled in from its website", width: 2383, height: 1395 },
    },
    {
        id: "influencer-discovery",
        title: "Influencer Discovery & Selection",
        description: "A filterable, searchable directory of creators with audience insights, engagement metrics, and content previews — designed for non-technical users to find the right influencers quickly.",
        shot: { src: "/CRClient/inflsearch.png", phone: "/phone/cr-discovery.webp", alt: "List of creators with their audience numbers and recent posts", width: 2479, height: 1557 },
    },
    {
        id: "campaign-inbox",
        title: "Campaign Inbox",
        description: "A centralized messaging hub where brand teams can communicate with influencers, review content submissions, and manage campaign-related conversations in one place.",
        shot: { src: "/CRClient/inbox.png", phone: "/phone/cr-inbox.webp", alt: "Campaign inbox with conversations on the left and an open message on the right", width: 2479, height: 1557 },
    },
    {
        id: "campaign-dashboard",
        title: "Campaign Dashboard",
        description: "A real-time overview of active campaigns with status tracking, performance metrics, content calendars, and at-a-glance insights for busy marketing teams.",
        shot: { src: "/CRClient/dashboard.png", phone: "/phone/cr-dashboard.webp", alt: "Campaign dashboard with totals along the top and lists of influencers below", width: 2479, height: 1497 },
    },
    {
        id: "influencer-management",
        title: "Influencer Management Table",
        description: "A comprehensive table view for managing influencer relationships — tracking statuses, payment history, past collaborations, and performance ratings across campaigns.",
        shot: { src: "/CRClient/infltable.png", phone: "/phone/cr-influencers.webp", alt: "Table of influencers and their status in a campaign", width: 2479, height: 1399 },
    },
];

const CRDashboard = () => (
    <ProjectPage>
        <ProjectHeader
            org="Creatorain"
            subtitle="2025-26 · B2B SaaS (Marketing)"
            title="Client App"
            badges={[
                { label: "SaaS", color: "blue" },
                { label: "B2B", color: "purple" },
                { label: "Campaign Management", color: "blue" },
                { label: "AI-Powered", color: "purple" },
            ]}
            description="The CreatoRain Client Dashboard is the core B2B product — a campaign management platform that enables restaurant and hospitality brands to discover, manage, and collaborate with food & lifestyle influencers."
            details={[
                { label: "Role", value: "Product Designer" },
                { label: "Tools", value: <>Figma, Next.js, <br className="max-md:hidden" />Tailwind CSS, CreatoRain DS</> },
                { label: "Domain", value: <>Influencer Marketing — <br className="max-md:hidden" />Hospitality & F&B</> },
            ]}
        />
        <Cover mat="sky">
            <Picture src="/CRClient/campaigns.png" phone="/phone/cr-campaigns.webp" alt="My Campaigns page with a photo card for each restaurant campaign" width={2367} height={1176} />
        </Cover>
        <Column>
            <p>Restaurant marketing teams need to run influencer campaigns but existing tools assume technical fluency. The dashboard bridges this gap with guided workflows, clear visual hierarchy, and natural language throughout.</p>
            <ProblemCard>How can we empower non-technical restaurant marketing teams to independently run end-to-end influencer campaigns without dedicated support?</ProblemCard>
        </Column>
        <DesignBrief
            items={[
                { title: "Research", description: "User interviews with restaurant marketing managers revealed that campaign management tools felt intimidating. Teams relied on spreadsheets and WhatsApp to coordinate influencer collaborations." },
                { title: "Design", description: "The design system was built around simplicity — wizard-based flows, progressive disclosure, and clear visual states. Every screen was designed to be self-explanatory for non-technical users.", hashLink: "#design" },
                { title: "Prototyping", description: "Interactive prototypes were tested with real restaurant teams to validate the campaign creation flow, influencer selection process, and messaging workflows before development." },
            ]}
        />
        <Screens id="design">
            {SCREENS.map(({ shot, ...screen }) => (
                <Screen key={screen.id} {...screen}>
                    <Shot {...shot} mat="sky" standing />
                </Screen>
            ))}
        </Screens>
    </ProjectPage>
);

export default CRDashboard;
