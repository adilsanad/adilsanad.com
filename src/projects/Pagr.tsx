import cover from "../assets/images/pagr/pagrcover.png";
import wireframes from "../assets/images/pagr/pagrwireframes.png";
import branding from "../assets/images/pagr/branding.png";
import home1 from "../assets/images/pagr/homensearch1.png";
import home2 from "../assets/images/pagr/homensearch2.png";
import home3 from "../assets/images/pagr/homensearch3.png";
import home4 from "../assets/images/pagr/homensearch4.png";
import map1 from "../assets/images/pagr/map1.png";
import map2 from "../assets/images/pagr/map2.png";
import map3 from "../assets/images/pagr/map3.png";
import community1 from "../assets/images/pagr/community1.png";
import community2 from "../assets/images/pagr/community2.png";
import community3 from "../assets/images/pagr/community3.png";
import filters from "../assets/images/pagr/filters.png";
import profile1 from "../assets/images/pagr/profile1.png";
import profile2 from "../assets/images/pagr/profile2.png";
import profile3 from "../assets/images/pagr/profile3.png";
import pfp1 from "../assets/images/pagr/pfp1.png";
import pfp2 from "../assets/images/pagr/pfp2.png";
import pfp3 from "../assets/images/pagr/pfp3.png";
import Marquee from "react-fast-marquee";
import { useIsPhone } from "../hooks/useIsPhone";
import { Band, Chapter, Column, DesignBrief, Palette, Persona, Personas, ProblemCard, ProjectHeader, ProjectPage, Prose, Screen, Screens, Swatch, Typefaces } from "../ds";

const PERSONAS: Persona[] = [
    {
        name: "Rahim Khan",
        age: 34,
        occupation: "Auto Electrician",
        location: "Sharjah, UAE",
        description: "Rahim moved to the UAE 8 years ago. He works long hours in an auto garage and uses mobile apps to find spare parts dealers, phone repair shops, and affordable services nearby. His phone is his primary tool for navigating the city.",
        profileImage: pfp1,
        insights: [
            "Uses a budget Android phone with limited data",
            "Prefers quick-loading apps that don’t waste time",
            "Relies on accurate business hours and direct-call buttons",
            "Navigates apps in English but prefers Urdu for conversations",
        ],
        painPoints: [
            "Outdated or fake listings waste his time",
            "No way to quickly compare nearby services",
            "Lack of offline access or save-for-later option",
        ],
        goals: [
            "Find verified nearby businesses with working numbers",
            "Call or copy contact details easily",
            "Bookmark important listings for repeated use",
        ],
        bgColor: "#FF0000"
    },
    {
        name: "Grace Nwosu",
        age: 29,
        occupation: "Fashion Boutique Owner",
        location: "Accra, Ghana",
        description: "Grace runs a small but growing boutique and uses mobile apps to discover suppliers, negotiate logistics, and keep her business lean. She depends on fast, dependable access to relevant vendor contacts.",
        profileImage: pfp2,
        insights: [
            "Shops around for deals across multiple vendors",
            "Uses WhatsApp to communicate with most suppliers",
            "Switches between personal and business accounts throughout the day",
            "Values user reviews, photos, and clear product categories",
        ],
        painPoints: [
            "Incomplete or duplicate listings",
            "No direct way to message vendors through the app",
            "Hard to distinguish trusted businesses from new or unreliable ones",
        ],
        goals: [
            "Filter suppliers by category, price, and delivery options",
            "Quickly contact vendors via WhatsApp or in-app messaging",
            "Organize saved vendors into collections by project type",
        ],
        bgColor: "#4260C6"
    },
    {
        name: "Humaid Al-Mazrouei",
        age: 38,
        occupation: "Entrepreneur",
        location: "Abu Dhabi, UAE",
        description: "Humaid runs a home services startup and is constantly scouting new vendors and partners. He’s tech-savvy and expects polished, trustworthy apps with real-time info and high usability.",
        profileImage: pfp3,
        insights: [
            "Switches between Arabic and English depending on use case",
            "Looks for professional, licensed service providers",
            "Relies heavily on search and filter features",
            "Shares business links with staff for procurement decisions",
        ],
        painPoints: [
            "Weak filtering/search for specialized services",
            "Unclear service coverage or availability",
            "Lack of verified badges or business credentials",
        ],
        goals: [
            "Use smart filters to find qualified vendors fast",
            "View credentials, ratings, and service areas clearly",
            "Save and share listings easily with his internal team",
        ],
        bgColor: "#FFB800"
    }
];

const BRIEF = [
    {
        title: "Research",
        description: "We explored and compared multiple competitor products, such as Yelp, Yellow Pages, etc. and found all the current offerings to be unintuitive, dated and missing comprehensive features like social features, navigation integration, etc.",
        hashLink: "#research",
    },
    {
        title: "Design",
        description: "Through the invaluable advice provided by our mentors, we designed comprehensive wireframes for the app, which we turned into Hi-Fi screens through multiple rounds of iteration based on mentor feedback.",
        hashLink: "#wireframing",
    },
    {
        title: "Prototyping",
        description: "After several iterations of design feedback and reworks, the prototype was ready for the final stages of the hackathon.",
        hashLink: "#finalscreens",
    },
];

const SWATCHES: [Swatch, Swatch, Swatch, Swatch] = [
    { name: "sea salt", hex: "#F8F8F8", text: "#391419" },
    { name: "tea rose", hex: "#F6D1D1", text: "#391419" },
    { name: "red", hex: "#FF0000", text: "#FFFFFF" },
    { name: "black bean", hex: "#391419", text: "#F8F8F8" },
];

const HOME_SCREENS = [
    { src: home1, alt: "Search with recent searches and the keyboard open" },
    { src: home2, alt: "Home page with categories and businesses nearby" },
    { src: home3, alt: "List of eateries with photos and ratings" },
    { src: home4, alt: "Business page with contact buttons and reviews" },
];

const MAP_SCREENS = [
    { src: map1, alt: "Map with nearby businesses along the bottom" },
    { src: map2, alt: "Business page for a barbershop, opened from the map" },
];

const COMMUNITY_SCREENS = [
    { src: community1, alt: "Trending posts in the user's locality" },
    { src: community2, alt: "Messages with people and businesses" },
    { src: community3, alt: "A full-screen photo shared in a community" },
];

const PROFILE_SCREENS = [
    { src: profile1, alt: "Profile page showing posts" },
    { src: profile2, alt: "Profile page showing favorites" },
    { src: profile3, alt: "Profile page with the details open for editing" },
];

type Picture = { src: string; alt: string };

/** Phones that glide past without end. */
const PhoneMarquee = ({ screens }: { screens: Picture[] }) => (
    <Marquee autoFill>
        {screens.map((screen) => (
            <img key={screen.src} {...screen} className="h-128 md:h-256 w-auto mx-3" />
        ))}
    </Marquee>
);

/** Phones side by side, which scroll if they don't fit. */
const PhoneRow = ({ screens }: { screens: Picture[] }) => (
    <div className="flex gap-5 max-md:px-4 overflow-x-auto custom-scrollbar">
        {screens.map((screen) => (
            <img key={screen.src} {...screen} className="max-md:h-128 md:min-w-0 md:flex-1 object-contain" />
        ))}
    </div>
);

const Pagr = () => {
    const isPhone = useIsPhone();
    return (
        <ProjectPage>
            <ProjectHeader
                org="Pagr"
                subtitle="2023 · Case Study"
                title="Pagr"
                badges={[
                    { label: "UX + UI", color: "orange" },
                    { label: "Mobile App", color: "orange" },
                    { label: "Hackathon", color: "brown" },
                ]}
                description="Pagr was a project submission for KIOXIA Toshiba's Hackcellence Fest '21 where I worked with my team to design a connected, user-centric Business Directory application, tailored for the Middle-East & Africa market."
                details={[
                    { label: "Role", value: "Product Designer" },
                    { label: "Tools", value: <>Figma, Miro, <br className="max-md:hidden" /> Adobe CC</> },
                    { label: "Areas of Study", value: <>Visual Design, Branding, <br className="max-md:hidden" /> User Research, Mobile Design</> },
                ]}
            />
            <Band className="py-20">
                <img src={cover} alt="The Pagr app on a phone held sideways, with a map and nearby businesses" className="w-full max-w-[960px] object-contain" />
            </Band>
            <Column>
                <Prose>
                    <p>People are often unaware of services and businesses available in their localities, and small businesses have a difficult time making their presence known. Most SMEs rely on word of mouth and advertising to market themselves, which can be a slow and expensive process.</p>
                    <p>Our design aims to create a modern user-centric interface that allows users to effortlessly find any service/business, and has business features aimed at increasing reach.</p>
                </Prose>
                <ProblemCard>How can we streamline the discovery process between users and new businesses?</ProblemCard>
            </Column>
            <DesignBrief items={BRIEF} />
            <Chapter id="research" title="User Profiles">
                <p>Considering the market we were designing for, we created appropriate user personas to best represent the variety of potential users and their unique needs and wants. This helped us set realistic objectives and work on the pain points faced by a diverse set of users.</p>
            </Chapter>
            <Personas personas={PERSONAS} />
            <Chapter id="wireframing" title="Wireframing">
                <p>Wireframes helped us quickly iterate and establish the app’s core structure. With feedback from our mentors, we finalized the core features, user flows, visual hierarchy, and overall information architecture.</p>
            </Chapter>
            <Band className="md:px-42">
                <img src={wireframes} alt="Wireframes of the app's main screens" className="w-full" />
            </Band>
            <Chapter title="Styling">
                <p>The style guidelines were set to reflect a sleek, high-performance, bold and innovative visual identity, appealing to both everyday users and local businesses. A user-friendly experience was the priority, so I ended up with a sufficiently high contrast, yet neutral palette.</p>
                <img src={branding} alt="The Pagr icon on a phone's home screen" className="px-2 md:px-8 py-8" />
            </Chapter>
            <Palette swatches={SWATCHES} />
            <Typefaces names={["Red Hat Display", "Red Hat Text"]} />
            <Screens id="finalscreens">
                <Screen across title="Home Page, Search & Business Pages" description="Pagr’s user-centric app streamlines business searches, allowing you to find new and popular establishments with purpose-built features and design choices, delivering a seamless and efficient experience.">
                    <PhoneMarquee screens={HOME_SCREENS} />
                </Screen>
                <Screen across title="Map View" description="Map view is an intuitive and efficient method of looking up POIs in your locality. It features search, filters, business details, ratings, and contact information that allows you to find and connect with what you need.">
                    <div className="flex max-md:flex-col md:items-center gap-5 md:pr-24">
                        {/* The picture is cut off on its left, so it sits against the edge of the page. */}
                        <img src={map3} alt="Map on a phone held sideways, beside a list of businesses" className="max-md:max-h-56 max-md:self-start md:min-w-0 md:flex-6 object-contain" />
                        <div className="min-w-0 md:flex-7">
                            <PhoneRow screens={MAP_SCREENS} />
                        </div>
                    </div>
                </Screen>
                <Screen across title="Community Features" description="Feature-rich community spaces were added to the app to help foster user-made communities and allow them to communicate and share in the app.">
                    <div className="md:px-24">
                        <PhoneRow screens={COMMUNITY_SCREENS} />
                    </div>
                </Screen>
                <Screen
                    title="Filters"
                    description={
                        <>
                            <p>The app offers advanced filters for a tailored experience, allowing you to find exactly what you’re looking for every time you open the app.</p>
                            <p>The filters change dynamically based on the context of the search, allowing for control over budgets, distance, ratings, cuisine, verification, etc.</p>
                        </>
                    }
                >
                    <img src={filters} alt="Search on the map, with filters for budget, distance and rating" className="max-h-128 md:max-h-256 object-contain" />
                </Screen>
                <Screen across title="Profile Pages" description="Profiles bring a user’s posts, reviews and favourite businesses together in one place, along with their followers and the points they’ve earned on Pagr.">
                    {isPhone ? (
                        <PhoneMarquee screens={PROFILE_SCREENS} />
                    ) : (
                        <div className="flex justify-center items-start gap-6 px-6">
                            {PROFILE_SCREENS.map((screen) => (
                                <img key={screen.src} {...screen} className="min-w-0 max-w-md flex-1 even:mt-48" />
                            ))}
                        </div>
                    )}
                </Screen>
            </Screens>
        </ProjectPage>
    );
};

export default Pagr;
