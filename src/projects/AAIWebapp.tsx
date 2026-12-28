import { Column, CoverStrip, DesignBrief, ProblemCard, ProjectHeader, ProjectPage, Screen, Screens, Shot } from "../ds";
import compactHome from "../assets/images/webapp/compact home.png";
import cover from "../assets/images/webapp/webappcover.png";
import flashcards from "../assets/images/webapp/flashcards.png";
import hero1 from "../assets/images/webapp/webapphero1.png";
import hero2 from "../assets/images/webapp/webapphero2.png";
import home from "../assets/images/webapp/subscriberhome.png";
import notes from "../assets/images/webapp/notedexpanded.png";
import quiz from "../assets/images/webapp/quiz.png";

const COVERS = [
    { src: hero1, phone: "/phone/ai-cover1.webp", alt: "A flashcard asking how to factor a polynomial" },
    { src: cover, phone: "/phone/ai-cover2.webp", alt: "The webapp's home screen, asking what study materials to transform" },
    { src: hero2, phone: "/phone/ai-cover3.webp", alt: "A multiple choice quiz question" },
];

const SCREENS = [
    { src: home, phone: "/phone/ai-home.webp", alt: "Home screen with an upload bar and a grid of study tools" },
    { src: quiz, phone: "/phone/ai-quiz.webp", alt: "Quiz mode with a multiple choice question" },
    { src: flashcards, phone: "/phone/ai-cards.webp", alt: "Flashcard mode with one card in the middle of the screen" },
    { src: notes, phone: "/phone/ai-notes.webp", alt: "A document's text beside the detailed notes made from it" },
    { src: compactHome, phone: "/phone/ai-compact.webp", alt: "Compact home screen with short prompts pointing to each feature" },
];

const AAIWebapp = () => (
    <ProjectPage>
        <ProjectHeader
            org="AnswersAi"
            subtitle="2025 · Shipped"
            title="Webapp Overhaul"
            liveLink="https://answersai.com"
            badges={[
                { label: "UX + UI", color: "orange" },
                { label: "React", color: "red" },
                { label: "Shipped", color: "green" },
            ]}
            description={
                <>
                    <p>A SaaS project I contributed to as part of the product design team, where I was responsible for designing and developing component systems for the webapp overhaul, in line with the product design system.</p>
                    <p>Additionally, I worked on building the frontend in ReactJS. Through multiple iterations, we cut down on redundant features and consolidated all functionality into a unified UI that was clean, simple and prioritized usability.</p>
                </>
            }
            details={[
                { label: "Role", value: <>Product Engineer <br className="max-md:hidden" />(Design & Dev)</> },
                { label: "Tools", value: <>Figma, Adobe CC, <br className="max-md:hidden" />React + tailwind</> },
                { label: "Areas of Study", value: <>Design Systems, Web Dev, <br />User Research</> },
            ]}
        />
        <CoverStrip images={COVERS} />
        <Column>
            <p>The existing web application faced usability and design inconsistencies that hindered user engagement and retention. The lack of cohesion across component systems led to inefficiencies in utilization and a fragmented user experience. Additionally, performance bottlenecks in the frontend resulted in suboptimal user interactions.</p>
            <ProblemCard>A fragmented UI experience and poor site organization led to difficulty in navigation, and inconsistent UI’s across features made for a far from ideal user experience and the app’s usability suffered for it.</ProblemCard>
            <p>To address these challenges, the overhaul aimed to redesign and develop a scalable component system, following company guidelines and industry standards.</p>
        </Column>
        <DesignBrief
            items={[
                { title: "Pain Points", description: "Users struggled with a fragmented UI experience, lack of visual hierarchy, and redundant features in multiple pages. A large part of the app's functionality was underutilized, and inconsistent design across systems was affecting usability." },
                { title: "Competitive Analysis", description: "Product in similar domains had cleaner UI, better content organization, and interactive elements that enhanced user engagement. Most used a unified workspace UI, and had nested systems for file management, etc." },
                { title: "Final Screens", description: "Multiple design and code iterations were conducted based on internal feedback and engagement metrics. We cut out all underutilized features and created a unified UI, in adherence to design guidelines. The redesign directly led to increase in user intake and subscriptions." },
            ]}
        />
        <Screens id="design">
            <Screen
                id="finished"
                title="Finished Pages"
                description={
                    <>
                        <p>We consolidated all separate features into one UI called 'Lecture Mode', and utilized a clean, minimal design with full-screen bento layouts for expanded views.</p>
                        <p>Ease of access/usage and functional hierarchy were our priorities, and we used prompts to encourage users to explore all the features available.</p>
                        <p>Overall, the webapp overhaul succeeded in its initial goal of simplifying the user experience and increasing active webapp users.</p>
                        <p>Feel free to contact me if you want more details on this project!</p>
                    </>
                }
            >
                {SCREENS.map((screen) => (
                    <Shot key={screen.src} {...screen} width={1010} height={653} />
                ))}
            </Screen>
        </Screens>
    </ProjectPage>
);

export default AAIWebapp;
