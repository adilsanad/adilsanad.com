import { Column, Cover, DesignBrief, Picture, ProblemCard, ProjectHeader, ProjectPage, Prose, Screen, Screens, Shot, TextLink } from "../../ds";

/** Eight separate pages leading into one. */
const OnePage = () => (
    <div className="grid md:grid-cols-[1.2fr_70px_1fr] items-center max-md:gap-4 max-md:mx-6 p-6 md:p-16 rounded-[16px] bg-tint text-ink">
        <ul className="grid grid-cols-2 gap-3 text-base">
            {["Home", "Research", "Document Review", "Parallel Review", "List of Dates", "Company Profile", "Translation", "Redline Analysis"].map((page) => (
                <li key={page} className="flex items-center px-4 py-3 min-h-16 leading-tight rounded-[10px] border border-accent-soft bg-page">{page}</li>
            ))}
        </ul>
        <svg viewBox="0 0 90 292" preserveAspectRatio="none" fill="none" className="max-md:hidden w-full h-full stroke-accent" strokeWidth="1.5" aria-hidden="true">
            <path d="M0 32C50 32 40 146 90 146M0 108C50 108 40 146 90 146M0 184C50 184 40 146 90 146M0 260C50 260 40 146 90 146" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="flex flex-col gap-3 px-6 py-10 md:p-10 rounded-[12px] border border-accent bg-page">
            <h2 className="font-averia-serif text-[1.8em] leading-tight">Ask Juris</h2>
            <p className="text-lg text-body">Research, drafting, review and analysis in one workspace.</p>
        </div>
    </div>
);

const UnifiedAssistant = () => (
    <ProjectPage>
        <ProjectHeader
            org="Jurisphere"
            title="Unified Assistant"
            subtitle="2026"
            liveLink="https://www.jurisphere.ai/tours/ask-juris/"
            badges={[
                { label: "Legal AI", color: "blue" },
                { label: "B2B", color: "purple" },
                { label: "React", color: "red" },
            ]}
            description="Ask Juris is the core of Jurisphere, a legal AI platform. I led UI and UX for the unified assistant, consolidating research, drafting and document review into a single conversational workspace, and built most of the frontend in React."
            details={[
                { label: "Role", value: "Design engineer" },
                { label: "Worked with", value: "Head of Product, engineering team" },
                { label: "When", value: "June to December 2026" },
            ]}
        />
        <Cover>
            <Picture src="/jurisphere/j-home.svg" phone="/jurisphere/j-home-m.svg" width={1440} height={900} alt="Ask Juris homepage: the question Where should we focus, a prompt box with its controls inside and beneath it, and three suggested skills" />
        </Cover>
        <Column>
            <Prose>
                <p>Jurisphere had grown into a set of separate tools, each with its own page and layout. Lawyers had to choose a tool before describing the task, and work on a single matter was often split across several of them.</p>
                <p>The goal was to bring everything into one assistant, with the output of each tool opening as an artifact beside the chat.</p>
            </Prose>
            <ProblemCard>How can we bring eight separate tools into one assistant, without losing the depth and traceability that legal work requires?</ProblemCard>
        </Column>
        <DesignBrief
            items={[
                { title: "Consolidation", description: "A single entry point for every task. Files, sources and modes are set in the composer, and the assistant decides which tools to run." },
                { title: "Transparency", description: "Longer agent runs needed clear feedback, so progress is shown as a live plan that stays with the answer as a record." },
                { title: "Verification", description: "Legal work depends on traceability. Every answer, table and document links back to its source within the same side panel." },
            ]}
        />
        <Screens>
            <Screen title="Tool Consolidation" description="Eight standalone pages were consolidated into Ask Juris. Navigation is now centred around projects and recent work, with tools triggered directly from the conversation.">
                <OnePage />
            </Screen>
            <Screen title="Composer" description="The composer separates context from behaviour. Files and legal sources are added inside the input, while the mode, knowledge, research and drafting controls sit below it. In an active thread it collapses to a single line, keeping the focus on the conversation.">
                <Shot src="/jurisphere/j-composer.svg" phone="/jurisphere/j-composer-m.svg" alt="The prompt box with two files attached, and Draft switched on in the row beneath" caption="Composer with attachments and Draft enabled" />
            </Screen>
            <Screen title="Agent Reasoning" description="I replaced a generic loading state with a live plan of the agent’s steps, each expandable to show the underlying tool calls. Once complete, it collapses into a summary above the answer, so the process can be reviewed without getting in the way.">
                <Shot src="/jurisphere/j-working.svg" phone="/jurisphere/j-working-m.svg" alt="The assistant’s plan part way through: one step done, one running with its two searches listed, and two to come" caption="Live plan with tool calls" />
                <Shot src="/jurisphere/j-answer.svg" phone="/jurisphere/j-answer-m.svg" alt="The finished answer under one line saying how long it took and how many steps" caption="Collapsed summary above the final answer" />
            </Screen>
            <Screen title="Tools as Artifacts" description={<p>Each tool’s output became an artifact: a card in the chat that opens in a side panel, where it can be refined through conversation. Parallel Review, the most complex of these, has{" "}<TextLink to="/jurisphere-parallel-review">its own case study</TextLink>.</p>}>
                <Shot src="/jurisphere/j-made.svg" phone="/jurisphere/j-made-m.svg" alt="One request answered with six cards: key dates, a company profile, a parallel review, a translation, a redline and a draft" caption="Multiple artifacts generated from a single request" />
                <Shot src="/jurisphere/j-dates.svg" phone="/jurisphere/j-dates-m.svg" alt="A timeline of seven key dates beside the chat, each with its source and page, and two of them marked" caption="List of Dates, with results highlighted from the chat" />
            </Screen>
            <Screen title="Artifact Framework" description="All artifacts share a framework I first designed for drafting and parallel review, with consistent tabs, headers, actions and view controls. The content area adapts to the task, so new tools can be added without needing a layout of their own.">
                <Shot src="/jurisphere/j-company.svg" phone="/jurisphere/j-company-m.svg" alt="A company profile beside the chat: details, directors, charges and latest filings, each numbered to its source" caption="Company Profile, based on MCA filings" />
                <Shot src="/jurisphere/j-translation.svg" phone="/jurisphere/j-translation-m.svg" alt="A lease in Marathi and English side by side, with clause 4 marked in both" caption="Translation, aligned by clause" />
                <Shot src="/jurisphere/j-redline.svg" phone="/jurisphere/j-redline-m.svg" alt="A contract with additions and deletions marked, beside a list of changes that shift risk" caption="Redline, with changes grouped by risk" />
            </Screen>
            <Screen title="Sources &amp; Citations" description="Sources were previously repeated under every reply. I consolidated them into a single panel for the whole thread, grouped by type and synced to the answer in view. Each citation opens the source at the exact passage.">
                <Shot src="/jurisphere/j-sources.svg" phone="/jurisphere/j-sources-m.svg" alt="An answer with five judgments and statutes listed in the sources panel" caption="Sources panel for the active answer" />
                <Shot
                    src="/jurisphere/j-judgment.svg"
                    phone="/jurisphere/j-judgment-m.svg"
                    alt="A judgment open beside the answer with the cited passage highlighted"
                    caption="Cited passage highlighted in the judgment"
                />
            </Screen>
        </Screens>
    </ProjectPage>
);

export default UnifiedAssistant;
