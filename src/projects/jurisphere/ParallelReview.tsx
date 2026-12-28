import { Link } from "react-router";
import CaseStudy, { Shot } from "./CaseStudy";

const ParallelReview = ({ isMobile }: { isMobile: boolean }) => (
    <CaseStudy
        isMobile={isMobile}
        header={{
            title: "Parallel Review",
            subtitle: "2026 · In progress",
            liveLink: "https://www.jurisphere.ai/tours/parallel-review/",
            badges: [
                { label: "Legal AI", color: "blue" },
                { label: "B2B", color: "purple" },
                { label: "React", color: "red" },
            ],
            description:
                "Put the same questions to a whole folder of agreements and read the answers in one table. It’s the largest of the results the assistant can make, and I’m redesigning it to open right beside the chat. I designed the screens and built most of the frontend. The link above is a public tour of the earlier version.",
            details: [
                { label: "Role", value: "Design engineer" },
                { label: "Worked with", value: "Engineers who built the review engine" },
                { label: "When", value: "April 2026 to now" },
            ],
        }}
        cover={<img className="w-full h-auto" src="/jurisphere/p-table.svg" width={1440} height={900} alt="A chat on the left and, beside it, a table with one agreement per row and one question per column" />}
        context={
            <>
                <p>In due diligence, a lawyer may need the same dozen facts from every contract in a data room. Parallel Review already did that, but on a separate page, with its own setup and its own chat.</p>
                <p>
                    The <Link className="underline underline-offset-4 hover:text-primary-500" to="/jurisphere-assistant">Unified Assistant</Link> was replacing separate tools with results that open beside the chat. This was the hardest one to
                    move: a table that can run to hundreds of answers, each of which has to be checked.
                </p>
            </>
        }
        problem="How can a lawyer question a whole folder of contracts without leaving the conversation they’re already in?"
        brief={[
            { title: "Ask", description: "Say what you need to know in a sentence. The assistant suggests the questions and the documents, and you can change either before anything runs." },
            { title: "Check", description: "Every cell opens into a full answer, and every answer leads back to the clause it came from. The table stays in view throughout." },
            { title: "Continue", description: "The assistant can read the finished table and change it, so a follow-up question or a new column is one more message." },
        ]}
        screens={[
            {
                title: "Ask in a sentence",
                description: "The assistant turns a request into a list of questions and a set of documents. You can edit both first.",
                media: <Shot src="/jurisphere/p-ask.svg" alt="A card listing suggested questions and ticked documents, with a Start Review button" caption="Nothing starts until you’ve checked the questions." />,
            },
            {
                title: "Room for the table",
                description: (
                    <>
                        <p>A table needs more width than a document, so the panel widens when a review is open and goes back when you leave it. Rows are numbered like a spreadsheet, and document names stay pinned.</p>
                        <br />
                        <p>I kept the surface quiet. Moving, pinning and hiding a column all live in its menu, and you can switch to reading one document at a time.</p>
                    </>
                ),
                media: (
                    <>
                        <Shot corner src="/jurisphere/p-menu.svg" alt="A menu open on a column header" caption="Everything you can do to a question, in one menu." />
                        <Shot src="/jurisphere/p-bydoc.svg" alt="One agreement with its answers listed below each other" caption="The same review, one document at a time." />
                    </>
                ),
            },
            {
                title: "The full answer",
                description: (
                    <>
                        <p>A cell holds the short answer. The full one was harder to place. I tried a side panel, which was cramped, and a dialog, which hid the table. A sheet that pulls up from the bottom kept both in view.</p>
                        <br />
                        <p>The question comes first, then the answer in a sentence, then the reasoning.</p>
                    </>
                ),
                media: <Shot src="/jurisphere/p-sheet.svg" alt="A sheet over the lower half of the table showing one question and its answer" caption="The table stays visible behind the answer." />,
            },
            {
                title: "Back to the clause",
                description: "A lawyer can’t sign off on an answer they can’t trace. Each citation opens the agreement at the clause it came from.",
                media: <Shot src="/jurisphere/p-clause.svg" alt="An agreement open with clause 14.2 highlighted" caption="The citation opens clause 14.2, marked." />,
            },
            {
                title: "Keep talking",
                description: "Ask a question that runs across every contract, or ask for a new column, and it fills in while you carry on.",
                media: <Shot src="/jurisphere/p-follow.svg" alt="The chat adding a question about liability caps while a new column fills in" caption="A new question, added from the chat." />,
            },
        ]}
        next={{ title: "Unified Assistant", link: "/jurisphere-assistant" }}
    />
);

export default ParallelReview;
