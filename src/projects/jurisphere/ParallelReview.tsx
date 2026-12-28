import { Column, Cover, DesignBrief, Picture, ProblemCard, ProjectHeader, ProjectPage, Prose, Screen, Screens, Shot, TextLink } from "../../ds";

const ParallelReview = () => (
    <ProjectPage>
        <ProjectHeader
            org="Jurisphere"
            title="Parallel Review"
            subtitle="2026 · In progress"
            liveLink="https://www.jurisphere.ai/tours/parallel-review/"
            badges={[
                { label: "Legal AI", color: "blue" },
                { label: "B2B", color: "purple" },
                { label: "React", color: "red" },
            ]}
            description="Parallel Review runs the same questions across a large set of contracts and brings the answers into a single table. I’m currently redesigning it as an artifact within the Unified Assistant, and have designed the full experience and built most of the frontend. The live link is a tour of the earlier version."
            details={[
                { label: "Role", value: "Design engineer" },
                { label: "Worked with", value: "Head of Product, engineering team" },
                { label: "When", value: "April 2026 to now" },
            ]}
        />
        <Cover>
            <Picture src="/jurisphere/p-table.svg" phone="/jurisphere/p-table-m.svg" width={1440} height={900} alt="A chat on the left and, beside it, a table with one agreement per row and one question per column" />
        </Cover>
        <Column>
            <Prose>
                <p>Due diligence often involves pulling the same details from every contract in a data room. Parallel Review already supported this, but as a standalone tool with its own setup and chat, disconnected from the rest of the workflow.</p>
                <p>
                    As part of the move to the <TextLink to="/jurisphere-assistant">Unified Assistant</TextLink>, it was redesigned as an artifact. It was the most complex tool to
                    bring over, given the density of the table and the need to verify every answer.
               </p>
            </Prose>
            <ProblemCard>How can we bring large-scale contract review into the assistant, while keeping it easy to scan, verify and build on?</ProblemCard>
        </Column>
        <DesignBrief
            items={[
                { title: "Setup", description: "Users describe what they need, and the assistant prepares the questions and document set for them to edit before running." },
                { title: "Verification", description: "Each cell expands into a full answer with citations, while the table stays in view." },
                { title: "Iteration", description: "The assistant can read and update the table, so follow-up questions and new columns are handled directly from the chat." },
            ]}
        />
        <Screens>
            <Screen title="Review Setup" description="Setup was simplified to a single request. The assistant suggests the questions and documents, and users can adjust both before starting the review.">
                <Shot src="/jurisphere/p-ask.svg" phone="/jurisphere/p-ask-m.svg" alt="A setup card with the contracts as file cards, the five suggested questions beneath them, and a Start Review button" caption="Suggested documents and questions, ready to edit" />
            </Screen>
            <Screen title="Table View" description="The panel expands to give the table more room, with numbered rows and pinned document names for easier scanning. Column actions are grouped into one menu to reduce clutter, and a document view allows for reviewing one contract at a time.">
                <Shot corner src="/jurisphere/p-menu.svg" phone="/jurisphere/p-menu-m.svg" alt="A menu open on a column header" caption="Column actions" />
                <Shot src="/jurisphere/p-bydoc.svg" phone="/jurisphere/p-bydoc-m.svg" alt="One agreement with its answers listed below each other" caption="Document view" />
            </Screen>
            <Screen title="Answer Details" description="Cells show a short answer, with the full reasoning one click away. I explored a side panel and a modal, but the first was too cramped and the second hid the table. A bottom sheet gave the answer enough space while keeping the table in context.">
                <Shot src="/jurisphere/p-sheet.svg" phone="/jurisphere/p-sheet-m.svg" alt="A sheet over the lower half of the table showing one question and its answer" caption="Full answer in a bottom sheet" />
            </Screen>
            <Screen title="Citations" description="Each citation opens the contract at the relevant clause, so findings can be verified without leaving the review.">
                <Shot corner src="/jurisphere/p-clause.svg" phone="/jurisphere/p-clause-m.svg" alt="An agreement open with clause 14.2 highlighted" caption="Cited clause highlighted in the contract" />
            </Screen>
            <Screen title="Follow-ups" description="Users can ask questions across the full set of contracts or add new columns from the chat. Answers fill in progressively, so work can continue in the meantime.">
                <Shot corner src="/jurisphere/p-follow.svg" phone="/jurisphere/p-follow-m.svg" alt="The chat adding a question about liability caps while a new column fills in" caption="Adding a column from the chat" />
            </Screen>
        </Screens>
    </ProjectPage>
);

export default ParallelReview;
