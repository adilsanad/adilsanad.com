import { Column, CoverStrip, DesignBrief, ProblemCard, ProjectHeader, ProjectPage, Reveal, Screen, Screens, Shot } from "../ds";
import cover from "../assets/images/website/websitecover.png";
import hero1 from "../assets/images/website/websitehero1.png";
import hero2 from "../assets/images/website/websitehero2.png";
import institutions from "../assets/images/website/institutions.png";
import landing from "../assets/images/website/lp1.png";
import oldSite from "../assets/images/website/oldsite.png";
import subscriberHome from "../assets/images/website/snapshot.png";

const COVERS = [
    { src: hero1, phone: "/phone/aw-cover1.webp", alt: "The landing page's section on improving your grades" },
    { src: cover, phone: "/phone/aw-cover2.webp", alt: "The new landing page, headed Answers to all your questions in seconds" },
    { src: hero2, phone: "/phone/aw-cover3.webp", alt: "The landing page's student reviews" },
];

const SCREENS = [
    {
        id: "landing",
        title: "Landing Page",
        description: (
            <>
                <p>I was responsible for designing multiple components for the landing page as well as designing and building both static and animated assets (product demos, vector animations, lottie etc.)</p>
                <p>I also worked on the development of these pages in React + tailwind, and handled all animation and interaction design.</p>
            </>
        ),
        shot: { src: landing, phone: "/phone/aw-landing.webp", alt: "The whole landing page, from the hero to the footer", width: 1440, height: 7668 },
    },
    {
        id: "institutions",
        title: "Institutions Page",
        description: "I was responsible for designing and developing a b2b Institutions page from scratch, meant to cater towards school administrators with a new product vertical aimed at teaching professionals.",
        shot: { src: institutions, phone: "/phone/aw-institutions.webp", alt: "The whole Institutions page, made for school administrators", width: 2880, height: 18362 },
    },
    {
        id: "subscriber",
        title: "Subscriber Home",
        description: "The redesign also involved all subpages and other non-functional pages, such as the homepage for subscribed users, FAQ's, T&C's etc.",
        shot: { src: subscriberHome, phone: "/phone/aw-subscriber.webp", alt: "The homepage that subscribed users see", width: 1010, height: 2539 },
    },
];

const AAIWebsite = () => (
    <ProjectPage>
        <ProjectHeader
            org="AnswersAi"
            subtitle="2024 · Shipped"
            title="Website Revamp"
            liveLink="https://answersai.com"
            badges={[
                { label: "UX + UI", color: "orange" },
                { label: "React", color: "red" },
                { label: "Shipped", color: "green" },
            ]}
            description={
                <>
                    <p>A project I contributed to as part of the product design team, where I worked on both the redesign of the product website, as well as the product design system. This was the first step in our broader plan of revamping the product along with its branding & identity.</p>
                    <p>I also worked on developing the frontend in ReactJS + tailwind, with CSS for animations.</p>
                </>
            }
            details={[
                { label: "Role", value: "Product Engineer (Design & Dev)" },
                { label: "Tools", value: "Figma, ReactJS + Tailwind, CSS" },
            ]}
        />
        <CoverStrip images={COVERS} />
        <Column>
            <p>The previous website’s outdated design and poor usability made it difficult for users to navigate and interact with the platform. Key information was hard to find, and the lack of a visually engaging interface led to high bounce rates. As a result, users weren’t spending much time on the site or returning for future visits.</p>
            <ProblemCard>Due to poor usability and an outdated interface, the website had low user engagement and high drop-off rates. Visitors weren’t staying long or exploring deeper into the platform.</ProblemCard>
        </Column>
        <Reveal className="col-span-full md:col-span-12 md:col-start-3">
            <Shot src={oldSite} phone="/phone/aw-old.webp" alt="The old landing page, dark with a laptop beside the heading One Click Question Solving" caption="Original Landing Page" width={980} height={796} />
        </Reveal>
        <Column>
            <p>To address this, we redesigned the website with a structured component system, improved navigation, and a more modern, user-friendly interface. These changes led to increased engagement, better retention, and improved overall user experience.</p>
        </Column>
        <DesignBrief
            items={[
                { title: "Pain Points", description: "Visitors struggled with an outdated interface, making it difficult to navigate and find relevant content quickly. The lack of visual hierarchy and engaging design elements contributed to high bounce rates and low retention." },
                { title: "Competitive Analysis", description: "Competitors had cleaner UI, better content organization, and interactive elements that enhanced user engagement. These insights informed our redesign strategy to improve usability and accessibility." },
                { title: "Iterations", description: "Multiple design and code iterations were conducted based on internal feedback and engagement metrics. The improved layout, streamlined navigation, and enhanced aesthetics led to better user retention and increased traffic to key sections of the website." },
            ]}
        />
        <Screens id="design">
            {SCREENS.map(({ shot, ...screen }) => (
                <Screen key={screen.id} {...screen}>
                    <Shot {...shot} />
                </Screen>
            ))}
        </Screens>
    </ProjectPage>
);

export default AAIWebsite;
