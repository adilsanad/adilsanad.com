import { Link } from "react-router";
import CaseStudy, { Shot } from "./CaseStudy";

/** Eight separate pages leading into one. */
const OnePage = () => (
    <div className="grid md:grid-cols-[1.2fr_70px_1fr] items-center max-md:gap-4 max-md:mx-6 p-6 md:p-16 rounded-[16px] bg-primary-200 text-neutral-900">
        <ul className="grid grid-cols-2 gap-3 text-base">
            {["Home", "Research", "Document Review", "Parallel Review", "List of Dates", "Company Profile", "Translation", "Redline Analysis"].map((page) => (
                <li key={page} className="flex items-center px-4 py-3 min-h-16 leading-tight rounded-[10px] border border-primary-300 bg-primary-100">{page}</li>
            ))}
        </ul>
        <svg className="max-md:hidden w-full h-full" viewBox="0 0 90 292" preserveAspectRatio="none" fill="none" stroke="#f08542" strokeWidth="1.5" aria-hidden="true">
            <path d="M0 32C50 32 40 146 90 146M0 108C50 108 40 146 90 146M0 184C50 184 40 146 90 146M0 260C50 260 40 146 90 146" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="flex flex-col gap-3 px-6 py-10 md:p-10 rounded-[12px] border border-primary-500 bg-primary-100">
            <h2 className="font-averia-serif text-[1.8em] leading-tight">Ask Juris</h2>
            <p className="text-lg text-neutral-500">Say what you need. The answer, table or document opens beside the chat.</p>
        </div>
    </div>
);

const UnifiedAssistant = ({ isMobile }: { isMobile: boolean }) => (
    <CaseStudy
        isMobile={isMobile}
        header={{
            title: "Unified Assistant",
            subtitle: "2026",
            liveLink: "https://www.jurisphere.ai/tours/ask-juris/",
            badges: [
                { label: "Legal AI", color: "blue" },
                { label: "B2B", color: "purple" },
                { label: "React", color: "red" },
            ],
            description:
                "Ask Juris is where lawyers start on Jurisphere, a legal AI platform. It replaced a set of separate tools with one conversation: research, drafting, tables and translations are all things it makes for you, with the sources kept beside them. I designed the screens and built most of the frontend.",
            details: [
                { label: "Role", value: "Design engineer" },
                { label: "Worked with", value: "Engineers building the assistant itself" },
                { label: "When", value: "June to December 2026" },
            ],
        }}
        cover={
            <img
                className="w-full h-auto"
                src="/jurisphere/j-home.svg"
                width={1440}
                height={900}
                alt="Ask Juris homepage: the question Where should we focus, a prompt box with its controls inside and beneath it, and three suggested skills"
            />
        }
        context={
            <>
                <p>Every job on Jurisphere had its own page: research, document review, lists of dates, company filings, translation. A lawyer had to pick a tool before saying what they needed, and one matter often needs several.</p>
                <p>I designed a single page to replace them. It started with research and document review, and is now taking in the other tools, so there are no tool pages left to choose from.</p>
            </>
        }
        problem="How can one conversation do the work of eight pages, and still let a lawyer check every answer?"
        brief={[
            { title: "Ask", description: "Say what you need in one box. Add files, switch on your firm’s knowledge, research or drafting, and the assistant picks the right tool for the rest." },
            { title: "Follow", description: "A thorough answer takes time, so each step appears as it starts, in plain words, and stays above the answer as a record of what was checked." },
            { title: "Check", description: "Lawyers can’t rely on a sentence they can’t trace. Answers, tables and documents all open in one panel beside the conversation, and lead back to the passage they came from." },
        ]}
        screens={[
            {
                title: "Eight doors, one job",
                description: "Eight pages became one, so nobody has to choose a tool before they’ve said what they need.",
                media: <OnePage />,
            },
            {
                title: "Two rows, two kinds of choice",
                description: (
                    <>
                        <p>“Read these two pleadings and draft a reply” is one request here.</p>
                        <br />
                        <p>Inside the box is what it reads: your files and legal sources. Beneath it is how it works: speed, your firm’s knowledge, research and drafting. In a chat, the box shrinks to one line and the row beneath stays.</p>
                        <br />
                        <p>There are no shortcuts to other tools, because the assistant starts those itself.</p>
                    </>
                ),
                media: <Shot src="/jurisphere/j-composer.svg" alt="The prompt box with two files attached, and Draft switched on in the row beneath" caption="Two pleadings attached and Draft switched on, in one request." />,
            },
            {
                title: "Show the work",
                description: (
                    <>
                        <p>I replaced a pulsing dot with the assistant’s plan. Each step ticks off as it finishes, and opens to show the tools it called.</p>
                        <br />
                        <p>The motion is quiet, and it switches off for people who ask their device for less of it.</p>
                    </>
                ),
                media: (
                    <>
                        <Shot src="/jurisphere/j-working.svg" alt="The assistant’s plan part way through: one step done, one running with its two searches listed, and two to come" caption="Working: the plan, with each tool call under its step." />
                        <Shot src="/jurisphere/j-answer.svg" alt="The finished answer under one line saying how long it took and how many steps" caption="Done: the plan folds into one line above the answer." />
                    </>
                ),
            },
            {
                title: "Tools became results",
                description: (
                    <>
                        <p>A list of dates used to be a place you went. Now it’s something you ask for. Each result arrives as a card in the chat, whatever kind it is, and opens in the same panel.</p>
                        <br />
                        <p>The conversation carries on beside it, so the next question can be about the result itself.</p>
                        <br />
                        <p>
                            Parallel Review, the biggest of these, has{" "}
                            <Link className="underline underline-offset-4 hover:text-primary-500" to="/jurisphere-parallel-review">its own case study</Link>.
                        </p>
                    </>
                ),
                media: (
                    <>
                        <Shot src="/jurisphere/j-made.svg" alt="One request answered with six cards: key dates, a company profile, a parallel review, a translation, a redline and a draft" caption="One request, six results." />
                        <Shot src="/jurisphere/j-dates.svg" alt="A timeline of seven key dates beside the chat, each with its source and page, and two of them marked" caption="List of Dates: ask about the timeline and the answer is marked on it." />
                    </>
                ),
            },
            {
                title: "One frame, different contents",
                description: (
                    <>
                        <p>Each tool had its own layout. Now they share the frame I designed for drafting and parallel review: tabs, a header, one row of actions and a switch between views.</p>
                        <br />
                        <p>Only the middle changes, to suit the job. A company fact carries the filing it came from, a translation lines up clause by clause, and a redline puts the risky changes first.</p>
                    </>
                ),
                media: (
                    <>
                        <Shot src="/jurisphere/j-company.svg" alt="A company profile beside the chat: details, directors, charges and latest filings, each numbered to its source" caption="Company Profile: built from filings at MCA, India’s company registry." />
                        <Shot src="/jurisphere/j-translation.svg" alt="A lease in Marathi and English side by side, with clause 4 marked in both" caption="Translation: the same clause, marked in both languages." />
                        <Shot src="/jurisphere/j-redline.svg" alt="A contract with additions and deletions marked, beside a list of changes that shift risk" caption="Redline: what changed, sorted by what it costs you." />
                    </>
                ),
            },
            {
                title: "Every answer can be checked",
                description: (
                    <>
                        <p>Sources used to be repeated under each reply. I gathered them into one panel for the whole conversation, grouped by type with duplicates removed.</p>
                        <br />
                        <p>As you scroll, the sources behind the answer on screen stay clear and the rest fade back.</p>
                    </>
                ),
                media: (
                    <>
                        <Shot src="/jurisphere/j-sources.svg" alt="An answer with five judgments and statutes listed in the sources panel" caption="Every source behind one answer, listed beside it." />
                        <Shot
                            src="/jurisphere/j-judgment.svg"
                            alt="A judgment open beside the answer with the cited passage highlighted"
                            caption="Choose a citation and the judgment opens at the passage. The judgment shown is public."
                        />
                    </>
                ),
            },
        ]}
        next={{ title: "Design System", link: "/jurisphere-design-system" }}
    />
);

export default UnifiedAssistant;
