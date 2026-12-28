import { Column, Cover, DesignBrief, ProblemCard, ProjectHeader, ProjectPage, Screen, Screens } from "../ds";

const SCREENS = [
    {
        id: "magic-link",
        title: "Magic Link Onboarding",
        description: "A frictionless onboarding experience where creators receive a magic link invitation, set up their profile, and connect their social accounts — all in under two minutes.",
    },
    {
        id: "platform-connection",
        title: "Platform Connection Dashboard",
        description: "A central hub for creators to link and manage their social media accounts. Real-time sync status, audience metrics, and content performance pulled from connected platforms.",
    },
    {
        id: "campaign-discovery",
        title: "Campaign Discovery",
        description: "A curated feed of available campaigns matched to the creator's niche, audience, and location. Filter by compensation type, content format, and restaurant category.",
    },
    {
        id: "campaign-detail",
        title: "Campaign Detail & Content Submission",
        description: "Detailed campaign briefs with requirements, deadlines, and deliverables. Creators can submit content drafts, track revision requests, and manage approvals in one flow.",
    },
    {
        id: "appointment-scheduler",
        title: "Appointment Scheduler",
        description: "An integrated scheduling tool for creators to book restaurant visits, coordinate content creation sessions, and manage their campaign calendar alongside personal commitments.",
    },
    {
        id: "creator-inbox",
        title: "Creator Inbox",
        description: "A unified messaging center for campaign communications, brand collaboration requests, and platform notifications — replacing the scattered DMs and emails creators typically manage.",
    },
];

/** Holds the place of a picture that hasn't been made yet. */
const Placeholder = ({ label, className }: { label: string; className: string }) => (
    <div className={`flex items-center justify-center p-6 text-center text-2xl text-faint ${className}`}>{label}</div>
);

const CRCreatorApp = () => (
    <ProjectPage>
        <ProjectHeader
            org="Creatorain"
            subtitle="2025-26 · Mobile App"
            title="Creator App"
            badges={[
                { label: "B2C", color: "blue" },
                { label: "Mobile-First", color: "purple" },
                { label: "Creator Economy", color: "blue" },
                { label: "Content Management", color: "purple" },
            ]}
            description="The CreatoRain Creator App is the creator-facing side of the platform — a mobile-first experience where food and lifestyle influencers discover campaigns, submit content, and manage collaborations with restaurant brands."
            details={[
                { label: "Role", value: "Product Designer" },
                { label: "Tools", value: <>Figma, Next.js, <br className="max-md:hidden" />Tailwind CSS, CreatoRain DS</> },
                { label: "Domain", value: <>Creator Economy — <br className="max-md:hidden" />Influencer Marketing</> },
            ]}
        />
        <Cover mat="sky">
            <Placeholder label="Cover Image" className="aspect-video bg-surface" />
        </Cover>
        <Column>
            <p>Creators juggle campaign opportunities across DMs, emails, and WhatsApp with no centralized way to manage collaborations. The Creator App consolidates everything into one mobile-first experience designed for on-the-go content creators.</p>
            <ProblemCard>How can we give creators a single, mobile-friendly hub to discover campaigns, submit content, and manage brand relationships without the chaos of scattered communication channels?</ProblemCard>
        </Column>
        <DesignBrief
            items={[
                { title: "Research", description: "Creator interviews revealed fragmented workflows — campaigns tracked in Notes apps, communication split across Instagram DMs, email, and WhatsApp. Creators wanted a single source of truth for all brand collaborations." },
                { title: "Design", description: "Mobile-first design with thumb-friendly interactions, swipeable campaign cards, and a bottom navigation pattern. The UI emphasizes content previews and quick actions over dense data tables.", hashLink: "#design" },
                { title: "Prototyping", description: "High-fidelity prototypes tested with active food creators validated the onboarding flow, campaign application process, and content submission experience on both iOS and Android devices." },
            ]}
        />
        <Screens id="design">
            {SCREENS.map((screen) => (
                <Screen key={screen.id} {...screen}>
                    <Placeholder label={screen.title} className="self-center w-full max-w-sm aspect-[9/16] rounded-[16px] bg-sky max-md:max-w-[calc(100%-3rem)] max-md:mb-6" />
                </Screen>
            ))}
        </Screens>
    </ProjectPage>
);

export default CRCreatorApp;
