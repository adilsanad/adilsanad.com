import heroUrban from "../assets/images/cyclo/cyclocover.png";
import heroRoadster from "../assets/images/cyclo/cyclohero1.png";
import heroJunior from "../assets/images/cyclo/cyclohero2.png";
import wireframes from "../assets/images/cyclo/wireframing.png";
import landingPage from "../assets/images/cyclo/landingpage.png";
import productPage from "../assets/images/cyclo/productpage.png";
import categoryPage from "../assets/images/cyclo/categorypage.png";
import cartPage from "../assets/images/cyclo/cart.png";
import checkoutPage from "../assets/images/cyclo/checkout2.png";
import confirmationPage from "../assets/images/cyclo/checkout3.png";
import supportPage1 from "../assets/images/cyclo/support1.png";
import supportPage2 from "../assets/images/cyclo/support2.png";
import pfp1 from "../assets/images/cyclo/user1.png";
import pfp2 from "../assets/images/cyclo/user2.png";
import { Band, Chapter, Column, CoverStrip, DesignBrief, Palette, Persona, Personas, ProblemCard, ProjectHeader, ProjectPage, Prose, Screen, Screens, Shot, Swatch, Typefaces } from "../ds";

const PERSONAS: Persona[] = [
    {
        name: "Mako Swann",
        age: 27,
        occupation: "Software Engineer",
        location: "Dubai, UAE",
        description: "Competitive, fitness-obsessed, early adopter of technology.",
        profileImage: pfp1,
        insights: [
            "Trains for triathlons year-round",
            "Rides road, mountain, and indoor cycling",
            "Prioritizes technology and lightweight components",
            "Tracks performance data and uses cycling apps",
        ],
        painPoints: [
            "Wants the latest and greatest technology to optimize performance",
            "Dislikes traditional bike shops with limited selection and outdated technology",
            "Seeks a curated selection of high-performance cycling components",
            "Needs a store that caters to multi-discipline athletes",
        ],
        goals: [
            "Wants the latest and greatest technology to optimize performance",
            "Dislikes traditional bike shops with limited selection and outdated technology",
            "Seeks a curated selection of high-performance cycling components",
            "Needs a store that caters to multi-discipline athletes",
        ],
        bgColor: "#4260C6"
    },
    {
        name: "Amelie Flores",
        age: 32,
        occupation: "Marketing Director",
        location: "Singapore",
        description: "Weekend warrior, tech enthusiast, values quality over price.",
        profileImage: pfp2,
        insights: [
            "Cycles on weekends with friends",
            "Prefers high-end road bikes",
            "Researches extensively before purchases",
            "Active on social cycling platforms",
        ],
        painPoints: [
            "Limited time for cycling due to busy work schedule",
            "Frustrated by inconsistent product availability",
            "Wants personalized recommendations",
            "Dislikes overwhelming choices without guidance",
        ],
        goals: [
            "Find equipment that maximizes limited training time",
            "Connect with like-minded cycling enthusiasts",
            "Upgrade components for better performance",
            "Discover new cycling routes and challenges",
        ],
        bgColor: "#FFB800"
    },
];

const COVERS = [
    { src: heroRoadster, alt: "Roadster series on the Cyclo home page" },
    { src: heroUrban, alt: "Urban series on the Cyclo home page" },
    { src: heroJunior, alt: "Junior series on the Cyclo home page" },
];

const BRIEF = [
    {
        title: "Research",
        description: "Research highlighted a strong demand for bike customization options, comprehensive support and service solutions, and flexible payment options.",
        hashLink: "#research",
    },
    {
        title: "Wireframing",
        description: "The wireframes focused on accessibility, intuitive navigation, and simplifying the shopping progression.",
        hashLink: "#wireframing",
    },
    {
        title: "Final Screens",
        description: "After several iterations of wireframing, I mocked up the final screens on Figma. More details below!",
        hashLink: "#finalscreens",
    },
];

const SWATCHES: [Swatch, Swatch, Swatch, Swatch] = [
    { name: "off-white", hex: "#FFFB2", fill: "#FFFBF2", text: "#343539" },
    { name: "floral white", hex: "#F1F1F1", text: "#343539" },
    { name: "xanthous", hex: "#F0B33E", text: "#343539" },
    { name: "jet black", hex: "#343539", text: "#FFFBF2" },
];

/** Not linked from the site for now, so it has no route. */
const Cyclo = () => (
    <ProjectPage>
        <ProjectHeader
            org="Cyclo"
            subtitle="2023 · Case Study"
            title="Cyclo"
            badges={[
                { label: "UX + UI", color: "orange" },
                { label: "Case Study", color: "brown" },
            ]}
            description="A case study I conducted independently, Cyclo was my attempt at creating an online presence for a physical product-based brand. My goal with this study was to explore design principles, branding and visual design."
            details={[
                { label: "Role", value: "Product Designer" },
                { label: "Tools", value: <>Figma, Miro, <br className="max-md:hidden" /> Adobe CC</> },
                { label: "Areas of Study", value: <>Visual Design, IA & Hierarchy, <br className="max-md:hidden" /> User Research</> },
            ]}
        />
        <CoverStrip images={COVERS} />
        <Column>
            <Prose>
                <p>Cyclo aims to establish an impactful online presence through a straightforward and easy to use webstore experience.</p>
                <p>The goal was to create a modern user-centric interface that improves the overall shopping journey, focusing on intuitive designs and bold design.</p>
            </Prose>
            <ProblemCard>How can we best market a cycling brand while providing customers an intuitive shopping experience?</ProblemCard>
        </Column>
        <DesignBrief items={BRIEF} />
        <Chapter id="research" title="User Profiles">
            <p>To represent the research I’ve conducted, I created the two following user personas, These user personas highlight the pain points faced by users with other platforms and their desired goals from a competitor.</p>
        </Chapter>
        <Personas personas={PERSONAS} />
        <Chapter id="wireframing" title="Wireframing">
            <p>Based off this research and after exploring the current market for a bit, I had a basic idea for the fundamentals of the webstore experience. I started the design process off with the wireframes of the website.</p>
        </Chapter>
        <Band>
            {/* The wireframes are partly see-through, so they need the white behind them. */}
            <img src={wireframes} alt="Wireframes of the store's main pages" className="w-full max-w-[1120px] px-4 md:px-12 bg-sheet" />
        </Band>
        <Chapter title="Styling">
            <p>The style guidelines were set to reflect a sleek, high-performance, bold and innovative visual identity, appealing to both casual and competitive riders. A user-friendly experience was priority so finally I ended up with a sufficiently high contrast, yet neutral palette.</p>
        </Chapter>
        <Palette swatches={SWATCHES} />
        <Typefaces names={["Red Hat Display", "Red Hat Text"]} />
        <Screens id="finalscreens">
            <Screen
                title="Landing Pages"
                description={
                    <>
                        <p>I went with a full-screen layout for the hero section, this way I could put the product front and centre.</p>
                        <p>Key navigation is immediately accessible past the hero screen through the categories— Bikes, Gear, and Parts.</p>
                        <p>A featured deals section showcases products on sale with clear pricing, ratings, and promotions.</p>
                    </>
                }
            >
                <Shot src={landingPage} alt="Landing page with categories and featured deals" width={1010} height={2946} />
            </Screen>
            <Screen
                title="Product Pages"
                description={
                    <>
                        <p>The layout chosen for the first fold again gives priority to the product with a large integrated gallery, and a pinned sidebar serves to highlight product information and features.</p>
                        <p>The sidebar also contains customization options, as well as CTA’s for both offline and online purchase options.</p>
                        <p>The rest of the page is pretty standard stuff, a section to highlight key features, followed by a review section and dropdown tabs for more detailed information.</p>
                    </>
                }
            >
                <Shot src={productPage} alt="Product page with a large gallery and a sidebar" width={1010} height={2916} />
            </Screen>
            <Screen
                title="Category Pages"
                description={
                    <>
                        <p>The product catalogue was divided widely into three categories: bikes, gear and parts.</p>
                        <p>Each category had their own subcategories which along with robust filter options allows users to find exactly what they want quickly.</p>
                    </>
                }
            >
                <Shot src={categoryPage} alt="Category page with filters" width={852} height={2385} />
            </Screen>
            <Screen title="Checkout Pages" description="Checkout Pages include the Cart, Checkout Screen, and Order Confirmation pages. These were designed with the goal of providing the user with all the essential information required to make a purchase decision in a concise and intuitive manner.">
                <Shot corner src={cartPage} alt="Cart" width={852} height={914} />
                <Shot corner src={checkoutPage} alt="Checkout form" width={852} height={1204} />
                <Shot corner src={confirmationPage} alt="Order confirmation" width={852} height={1268} />
            </Screen>
            <Screen title="Support Pages" description="I also designed some support pages, such as a support centre, physical store locator and faq page.">
                <Shot corner src={supportPage1} alt="Store locator with a map and a list of outlets" width={852} height={1420} />
                <Shot corner src={supportPage2} alt="Support centre" width={852} height={420} />
            </Screen>
        </Screens>
    </ProjectPage>
);

export default Cyclo;
