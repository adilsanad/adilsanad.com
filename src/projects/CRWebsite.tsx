import { Column, Cover, DesignBrief, Picture, ProblemCard, ProjectHeader, ProjectPage, Screen, Screens, Shot } from "../ds";

const SCREENS = [
    {
        id: "hero",
        title: "Hero & Navigation",
        description: "Full-width hero section with animated product demo, clear value proposition, and intuitive navigation designed to hook restaurant operators within seconds.",
        shot: { src: "/CRWebsite/landingpg.png", phone: "/phone/cw-landing.webp", alt: "The whole landing page, from the hero to the footer", height: 9848 },
    },
    {
        id: "features",
        title: "Features Overview",
        description: "A scroll-driven features walkthrough using alternating layouts, micro-animations, and real product screenshots to explain the platform without overwhelming visitors.",
        shot: { src: "/CRWebsite/platformpg.png", phone: "/phone/cw-platform.webp", alt: "The whole platform page, headed Restaurant Marketing done right", height: 16037 },
    },
    {
        id: "pricing",
        title: "Social Proof & Pricing",
        description: "Testimonials from real restaurant partners, ROI metrics, and a transparent pricing section designed to build trust and drive demo requests.",
        shot: { src: "/CRWebsite/pricingpg.png", phone: "/phone/cw-pricing.webp", alt: "The whole pricing page", height: 4621 },
    },
    {
        id: "blog",
        title: "Blog",
        description: "A content hub featuring industry insights, influencer marketing tips, and case studies — designed to drive organic traffic and establish CreatoRain as a thought leader in the hospitality marketing space.",
        shot: { src: "/CRWebsite/blogpg.png", phone: "/phone/cw-blog.webp", alt: "The whole blog page", height: 5017 },
    },
];

const CRWebsite = () => (
    <ProjectPage>
        <ProjectHeader
            org="Creatorain"
            subtitle="2025-26 · Marketing"
            title="Marketing Website"
            badges={[
                { label: "Landing Page", color: "blue" },
                { label: "Marketing", color: "purple" },
                { label: "B2B", color: "blue" },
                { label: "Motion Design", color: "purple" },
                { label: "Conversion-Focused", color: "blue" },
            ]}
            description="CreatoRain needed a public-facing website that communicates a complex influencer marketing product to busy restaurant operators — clearly, quickly, and persuasively."
            details={[
                { label: "Role", value: "Product Designer" },
                { label: "Tools", value: <>Figma, React, Vite, <br className="max-md:hidden" />Tailwind CSS, Framer Motion</> },
                { label: "Domain", value: <>Influencer Marketing — <br className="max-md:hidden" />Hospitality & F&B</> },
            ]}
        />
        <Cover mat="sky">
            <Picture src="/CRWebsite/landingpg.png" phone="/phone/cw-landing.webp" alt="The landing page's hero, headed Influencer Marketing on Autopilot" className="max-md:max-h-[440px] object-cover object-top" width={2880} height={9848} />
        </Cover>
        <Column>
            <p>The marketing website serves as the first touchpoint for potential clients — restaurant and hospitality brands looking to leverage influencer marketing. The site needed to translate product complexity into simple, compelling narratives.</p>
            <ProblemCard>How can we communicate a complex B2B SaaS product to non-technical restaurant operators in a way that drives sign-ups and demo requests?</ProblemCard>
        </Column>
        <DesignBrief
            items={[
                { title: "Research", description: "Competitive analysis of hospitality SaaS landing pages and influencer marketing platforms to identify messaging patterns and conversion best practices." },
                { title: "Design", description: "Visual direction established with warm, approachable brand tones. Sections designed to walk visitors through the product story with clear CTAs and social proof.", hashLink: "#design" },
                { title: "Implementation", description: "Built with React, Vite, and Tailwind CSS. Framer Motion animations added for scroll-driven storytelling and micro-interactions throughout the page." },
            ]}
        />
        <Screens id="design">
            {SCREENS.map(({ shot, ...screen }) => (
                <Screen key={screen.id} {...screen}>
                    <Shot {...shot} width={2880} mat="sky" />
                </Screen>
            ))}
        </Screens>
    </ProjectPage>
);

export default CRWebsite;
