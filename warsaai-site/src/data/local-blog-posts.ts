/**
 * Blog posts shipped with the site code instead of the database.
 *
 * Used on the TEST site so articles can be reviewed without writing to the live
 * Supabase blog table (which www.warsaai.com also reads).
 *
 * ROLLBACK: set LOCAL_POSTS_ENABLED to false (or empty LOCAL_POSTS) and rebuild.
 * The blog then shows database posts only, exactly as before.
 */
import type { BlogPost } from "@/lib/services/blog-service";

export const LOCAL_POSTS_ENABLED = true;

const AI_STRATEGY_GAP_HTML = `
<p><em>Lessons from Goldman Sachs, JPMorgan, Deloitte, McKinsey, MIT, OpenAI and Anthropic.</em></p>

<h2>The gap, in numbers</h2>
<ul>
  <li><strong>Deloitte (2026):</strong> only about a quarter of organisations have moved 40% or more of their AI pilots into production. 84% have not redesigned jobs, and only 21% have mature oversight for autonomous systems.</li>
  <li><strong>McKinsey (2025):</strong> 88% of organisations now use AI regularly, but two-thirds are still stuck in experimentation or pilots. Only about 6% are "high performers", defined as companies where AI drives 5% or more of EBIT.</li>
  <li><strong>MIT NANDA (2025):</strong> 95% of organisations see no measurable business return, despite $30–40 billion in enterprise spending on generative AI.</li>
</ul>

<h2>Top 10 practices for closing the gap</h2>

<h3>1. Make AI part of the operating model, not a side project (Goldman Sachs)</h3>
<p>OneGS 3.0 is a multi-year transformation that embeds AI as a core operating capability rather than a standalone tool. It is built around six named workstreams, starting with client onboarding and KYC and enterprise risk.</p>

<h3>2. Fund AI like core infrastructure (JPMorgan)</h3>
<p>In January 2026 JPMorgan reclassified AI spending as core infrastructure. Jamie Dimon has said the bank spends about $2 billion a year on AI and books roughly $2 billion in measurable benefits, so the programme effectively pays for itself.</p>

<h3>3. Give everyone secure tools, then measure use (JPMorgan, Goldman Sachs)</h3>
<p>JPMorgan's internal LLM Suite is used by roughly 150,000 employees weekly, with users estimating about four hours saved per week.</p>

<h3>4. Redesign the workflow instead of bolting AI onto it (McKinsey)</h3>
<p>High performers are nearly three times as likely as others to fundamentally redesign their workflows when they deploy AI.</p>

<h3>5. Aim for growth, not just cost cutting (McKinsey)</h3>
<p>80% of respondents name efficiency as a goal, but high performers are much more likely to also target growth and innovation.</p>

<h3>6. Fix the data first (Goldman Sachs)</h3>
<p>Goldman says that getting the full benefit of AI requires not just new tools, but timely, accurate and complete data across the organisation.</p>

<h3>7. Start with evals before you scale (OpenAI)</h3>
<p>OpenAI's first lesson for enterprise adoption is to use a systematic evaluation process to measure how models perform against your use cases. Evals gave Morgan Stanley the confidence to move its use cases into production.</p>

<h3>8. Start simple: workflows before autonomous agents (Anthropic)</h3>
<p>Anthropic found the most successful implementations used simple, composable patterns rather than complex frameworks. Workflows give predictability and consistency for well-defined tasks; agents are the better choice when flexibility and model-driven decisions are needed at scale.</p>

<h3>9. Put governance in place before agents spread (Deloitte)</h3>
<p>Nearly 3 in 4 (74%) companies plan to deploy agentic AI within two years, but only about 1 in 5 have a mature governance model for agents.</p>

<h3>10. Plan the people side: redeploy and empower (JPMorgan, MIT)</h3>
<p>Dimon says JPMorgan already has "huge redeployment plans" for staff affected by AI. MIT concludes that bridging the divide means shifting from building to buying, from central labs to empowered teams, and from static tools to adaptive systems.</p>

<h2>Insights on AI strategy and implementation</h2>
<p>The AI models aren't what's holding companies back. The gap comes from how the work is organised: how workflows are designed, the state of the data, whether results are measured, and who owns the work. MIT's lead author made the same point: failures were less about model quality and more about how organisations try to use them.</p>
`;

const AI_STRATEGY_GAP_SOURCES = [
  { title: "Deloitte – State of AI in the Enterprise 2026", url: "https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/content/state-of-ai-in-the-enterprise.html" },
  { title: "McKinsey – The State of AI in 2025", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-state-of-ai-2025" },
  { title: "MIT NANDA – The GenAI Divide (coverage, Virtualization Review)", url: "https://virtualizationreview.com/Articles/2025/08/19/MIT-Report-Finds-Most-AI-Business-Investments-Fail-Reveals-GenAI-Divide.aspx" },
  { title: "Goldman Sachs OneGS 3.0 (Banking Exchange)", url: "https://www.bankingexchange.com/news-feed/item/10579-goldman-sachs-puts-ai-at-core-of-new-strategy?Itemid=620" },
  { title: "JPMorgan reclassifies AI as core infrastructure", url: "https://www.beri.net/article/jpmorgan-reclassifies-ai-core-infrastructure-2026" },
  { title: "JPMorgan AI pays for itself (Dimon, Bloomberg TV)", url: "https://ai2.work/blog/how-jpmorgan-s-ai-now-pays-for-itself-inside-the-2b-bet" },
  { title: "Dimon on redeployment (Business Today)", url: "https://www.businesstoday.in/amp/latest/trends/story/have-huge-redeployment-plans-jamie-dimon-lays-out-jpmorgan-chases-ambitious-ai-rewire-strategy-518242-2026-02-26" },
  { title: "OpenAI – AI in the Enterprise", url: "https://cdn.openai.com/business-guides-and-resources/ai-in-the-enterprise.pdf" },
  { title: "Anthropic – Building effective agents", url: "https://anthropic.com/engineering/building-effective-agents" },
];

const GOVERNANCE_BEFORE_AUTOMATION_HTML = `
<p><em>A practical framework for businesses automating their first workflows, not just the enterprises writing policy papers about it.</em></p>

<h2>Why governance usually arrives too late</h2>
<p>Most small and mid-sized businesses treat governance as something to think about once an agent is already running — a policy written after the fact to explain what the automation has been doing for six months. That order is backwards. Governance is what decides whether an agent can be trusted with real work in the first place.</p>

<h2>Three questions to answer before anything is built</h2>
<h3>1. Who owns this workflow?</h3>
<p>Not "the IT team" or "operations" in general — a named person who can say yes or no to a change in how the agent behaves. Without an owner, nobody notices when an agent's behaviour quietly drifts from what was agreed.</p>

<h3>2. What can it decide alone, and what needs a human?</h3>
<p>Draw this line before go-live, not after an incident forces the conversation. A reasonable default: anything reversible and low-stakes runs automatically; anything financial, legal, or client-facing waits for sign-off.</p>

<h3>3. How will you know what it did?</h3>
<p>If the honest answer is "we'd have to ask the agent," that's not an audit trail — it's a black box with good intentions. Every action needs a timestamped record that exists independently of the system that performed it.</p>

<h2>Scaling governance to the size of the business</h2>
<p>A five-person company doesn't need the governance committee structure of a bank, but it needs the same three answers above for every workflow it automates. The framework scales down — the discipline doesn't disappear.</p>

<h2>What this looks like in practice</h2>
<p>At WarsaAi, we structure this as the <strong>Governed AI Lifecycle™</strong>: request, decision, approval, execution, audit, and improvement. Every automated action moves through the same six stages, regardless of how big the business is. The detail is on our <a href="/governance">Governance</a> page.</p>
`;

const AUDITABLE_WORKFLOWS_HTML = `
<p><em>"Human-in-the-loop" gets used as a checkbox phrase. Here's what it actually has to mean to be worth anything.</em></p>

<h2>The phrase is doing less work than people think</h2>
<p>Plenty of AI rollouts claim to have a human in the loop because a person technically clicks "approve" somewhere in the process. That's not oversight — it's a formality, especially if the person approving has no real way to evaluate what they're approving.</p>

<h2>What makes an approval step real</h2>
<ul>
  <li><strong>Context, not just a button.</strong> The approver needs to see what the agent is proposing to do and why, not just a generic "approve/reject" prompt.</li>
  <li><strong>A threshold that means something.</strong> If everything routes to a human, the human stops reading carefully. Approval steps should be reserved for the decisions where a mistake actually costs something.</li>
  <li><strong>Time to actually decide.</strong> An approval that has to happen in four seconds to avoid blocking the workflow isn't oversight — it's theatre.</li>
</ul>

<h2>Auditability is the other half</h2>
<p>Human-in-the-loop without an audit trail only protects the next decision. An audit trail protects every decision already made — it's what lets you answer "why did this happen" six months later, not just "who do I ask right now."</p>
<p>A workflow is auditable when three things are true: every action is logged with a timestamp, every log entry is tied to the request that triggered it, and the log exists somewhere the agent itself can't edit.</p>

<h2>Where this breaks down in practice</h2>
<p>Usually at the seams — handoffs between systems, exceptions nobody anticipated, the one workflow variant that wasn't part of the original design. That's exactly where we focus review during <a href="/implementation">Implementation</a> and ongoing <a href="/support">Support</a>: not the happy path, the edge cases.</p>
`;

const PROCESSES_WORTH_AUTOMATING_HTML = `
<p><em>Not every repetitive task is worth automating first. Here's how to find the ones that actually move the needle.</em></p>

<h2>Volume isn't the only thing that matters</h2>
<p>The instinct is to automate whatever happens most often. That's a reasonable starting filter, but it misses the two things that actually determine whether automating a process is worth the effort: how much it costs when it's done badly, and how consistently it's done today.</p>

<h2>A simple way to score a candidate process</h2>
<h3>Frequency</h3>
<p>How often does this happen — daily, weekly, monthly? High-frequency processes compound even small time savings quickly.</p>

<h3>Cost of error</h3>
<p>What happens when this is done wrong? A typo in an internal report costs little. A missed compliance sign-off or a reconciliation break costs a lot. Processes with a high cost of error benefit from automation twice over: speed, and consistency.</p>

<h3>Consistency today</h3>
<p>Is this process already well-defined and done the same way every time, or does it depend on who's doing it? A process that's inconsistent today is harder to automate well until it's mapped properly — which is exactly what the Discover and Map stages of an engagement are for.</p>

<h2>The processes that score highest, usually</h2>
<ul>
  <li>Anything involving matching two sets of records against each other (reconciliation, document checklists)</li>
  <li>Anything that requires reading and categorising unstructured input at volume (inbox triage, ticket routing)</li>
  <li>Anything that's currently tracked "informally" — a spreadsheet, a memory, a follow-up email someone has to remember to send</li>
</ul>

<h2>What to leave alone, for now</h2>
<p>Processes that change shape every time, or that depend heavily on judgement calls nobody has written down yet, are poor first candidates. Automate those once they've been through a proper Discovery pass — not before.</p>
`;

const WHY_AI_PROJECTS_FAIL_HTML = `
<p><em>The pattern repeats often enough to be worth naming plainly.</em></p>

<h2>It's rarely the model</h2>
<p>By the time a project fails, there's usually a model somewhere in the stack that technically works. The failure sits elsewhere — in how the work around the model was set up.</p>

<h2>The five failure patterns we see most often</h2>
<h3>1. No one owns the outcome</h3>
<p>A pilot gets built, a few people like the demo, and then it has no clear owner to push it from pilot to production. It dies of neglect, not of a technical problem.</p>

<h3>2. The workflow was never mapped</h3>
<p>The agent gets built against an assumed version of the process instead of the real one. It works in the demo and breaks on the first real exception, because the exception was never part of the design.</p>

<h3>3. No threshold for human review</h3>
<p>Either everything needs approval, which kills the speed benefit, or nothing does, which removes the safety net. Both extremes erode trust in the system, just in different directions.</p>

<h3>4. Success was never defined</h3>
<p>"Faster" and "better" aren't metrics. Without an agreed number — time saved, errors caught, backlog cleared — nobody can say whether the project worked, including the people who built it.</p>

<h3>5. It was scoped to impress, not to solve a problem</h3>
<p>The flashiest possible use case gets picked over the process that's actually costing the business the most time. It demos well and gets quietly abandoned once the novelty wears off.</p>

<h2>What avoiding these actually requires</h2>
<p>None of the five are technology problems. They're scoping, ownership, and measurement problems — which means avoiding them doesn't require a better model, it requires doing <a href="/discovery">Discovery</a> properly before anything gets built.</p>
`;

const TRADING_SYSTEMS_LESSONS_HTML = `
<p><em>Two decades in electronic trading operations taught a specific set of lessons about what "reliable" actually requires. Most of them transfer directly to business process automation.</em></p>

<h2>A problem noticed an hour late is already a different problem</h2>
<p>In trading operations, you don't get the luxury of finding out about a break the next morning — by then the position has moved, and fixing it costs more than it would have an hour earlier. The same logic applies to a business process; it just runs on a slower clock. An invoice reconciliation break discovered at month-end costs far more to untangle than one flagged the day it happened.</p>

<h2>Monitoring has to watch the process, not just the system</h2>
<p>A system can report "all green" while the process it's supposed to support quietly stops working — a feed that's technically up but delivering stale data, a job that completes without producing the output it should have. The lesson: monitor outcomes, not just uptime.</p>

<h2>Redundancy isn't paranoia, it's the job</h2>
<p>Critical trading infrastructure is never built around a single point of failure, because a single failure during a live trading session is not a theoretical risk. Business workflows deserve the same instinct at a smaller scale: what happens if this integration is down for an hour? Who notices, and what's the fallback?</p>

<h2>An audit trail is infrastructure, not paperwork</h2>
<p>In a regulated trading environment, the audit trail is built into how the system runs — it's not assembled afterwards to satisfy a request. That's the standard we apply to every agent we build: the evidence exists because the system produced it as a byproduct of running correctly, not because someone reconstructed it under deadline pressure.</p>

<h2>Why this matters for a business that's never run a trading desk</h2>
<p>You don't need millisecond latency requirements to benefit from this discipline. You need the same underlying habit: treat the process that keeps the business running as seriously as the process that makes the business money, because eventually they're the same process.</p>
`;

const OPERATIONAL_CONTINUITY_HTML = `
<p><em>What happens when an automated process breaks matters more than how often it runs successfully.</em></p>

<h2>Automation changes what "going wrong" looks like</h2>
<p>A manual process that breaks is usually obvious — someone notices because they're the one doing the work. An automated process can keep running quietly in a broken state for days before anyone notices the output doesn't look right, because nobody is watching it step by step anymore. Continuity planning is what closes that gap.</p>

<h2>The three questions every automated workflow needs an answer to</h2>
<h3>How would we know if this stopped working correctly?</h3>
<p>Not "stopped running" — stopped working <em>correctly</em>. A process can execute successfully and still produce the wrong output if an upstream system changed its data format, or an edge case wasn't handled. Monitoring needs to check the result, not just whether the job completed.</p>

<h3>What's the fallback while it's down?</h3>
<p>Every automated workflow replaced a manual one. Make sure that manual path hasn't been fully forgotten — someone should still know how to do the reconciliation or the ticket triage by hand for a day if they absolutely have to.</p>

<h3>Who gets the alert, and what do they do with it?</h3>
<p>An alert that goes to an inbox nobody checks is the same as no alert. Every exception needs a named recipient and an agreed response time, graded by how much the failure actually costs if it sits for an hour versus a day.</p>

<h2>Where this fits in the lifecycle</h2>
<p>This is the Monitor and Optimise stages of how we run every engagement: watch every run, alert on exceptions immediately, and use what the data shows to close gaps before they cause a real incident. The detail of how that works day to day is on our <a href="/support">Support</a> page.</p>
`;

export const LOCAL_POSTS: BlogPost[] = [
  {
    id: "local-ai-strategy-gap-2026-11",
    title: "The Gap Between AI Strategy and Reality: Top 10 Best Practices",
    slug: "ai-strategy-vs-reality-top-10-best-practices",
    category: "AI Strategy",
    author: "Ahmed Warsame",
    author_image: "/images/company/ahmed-warsame-avatar.jpg",
    status: "published",
    date: "Nov 19, 2026",
    read_time: "4 min read",
    image: "/images/blog/ai-strategy-gap.svg",
    content: AI_STRATEGY_GAP_HTML,
    sources: AI_STRATEGY_GAP_SOURCES,
    created_at: "2026-11-19T12:00:00.000Z",
    updated_at: "2026-11-19T12:00:00.000Z",
  },
  {
    id: "local-governance-before-automation-2026-12",
    title: "Governance Before Automation: A Framework for Small and Mid-Sized Businesses",
    slug: "governance-before-automation",
    category: "Governance",
    author: "Ahmed Warsame",
    author_image: "/images/company/ahmed-warsame-avatar.jpg",
    status: "published",
    date: "Dec 1, 2026",
    read_time: "4 min read",
    image: "/images/blog/governance-before-automation.svg",
    content: GOVERNANCE_BEFORE_AUTOMATION_HTML,
    created_at: "2026-12-01T12:00:00.000Z",
    updated_at: "2026-12-01T12:00:00.000Z",
  },
  {
    id: "local-auditable-ai-workflows-2026-12",
    title: "Building Auditable AI Workflows: What Human-in-the-Loop Actually Means",
    slug: "building-auditable-ai-workflows",
    category: "Governance",
    author: "Ahmed Warsame",
    author_image: "/images/company/ahmed-warsame-avatar.jpg",
    status: "published",
    date: "Dec 3, 2026",
    read_time: "5 min read",
    image: "/images/blog/auditable-ai-workflows.svg",
    content: AUDITABLE_WORKFLOWS_HTML,
    created_at: "2026-12-03T12:00:00.000Z",
    updated_at: "2026-12-03T12:00:00.000Z",
  },
  {
    id: "local-processes-worth-automating-2026-12",
    title: "How to Identify Processes Worth Automating",
    slug: "how-to-identify-processes-worth-automating",
    category: "Automation",
    author: "Ahmed Warsame",
    author_image: "/images/company/ahmed-warsame-avatar.jpg",
    status: "published",
    date: "Dec 5, 2026",
    read_time: "4 min read",
    image: "/images/blog/processes-worth-automating.svg",
    content: PROCESSES_WORTH_AUTOMATING_HTML,
    created_at: "2026-12-05T12:00:00.000Z",
    updated_at: "2026-12-05T12:00:00.000Z",
  },
  {
    id: "local-why-ai-projects-fail-2026-12",
    title: "Why Most AI Projects Fail (And How to Avoid Being One of Them)",
    slug: "why-most-ai-projects-fail",
    category: "Automation",
    author: "Ahmed Warsame",
    author_image: "/images/company/ahmed-warsame-avatar.jpg",
    status: "published",
    date: "Dec 6, 2026",
    read_time: "5 min read",
    image: "/images/blog/why-ai-projects-fail.svg",
    content: WHY_AI_PROJECTS_FAIL_HTML,
    created_at: "2026-12-06T12:00:00.000Z",
    updated_at: "2026-12-06T12:00:00.000Z",
  },
  {
    id: "local-trading-systems-lessons-2026-12",
    title: "Lessons From Supporting Trading Systems: What Electronic Trading Taught Me About Operational Risk",
    slug: "lessons-from-supporting-trading-systems",
    category: "Operations",
    author: "Ahmed Warsame",
    author_image: "/images/company/ahmed-warsame-avatar.jpg",
    status: "published",
    date: "Dec 8, 2026",
    read_time: "5 min read",
    image: "/images/blog/lessons-from-trading-systems.svg",
    content: TRADING_SYSTEMS_LESSONS_HTML,
    created_at: "2026-12-08T12:00:00.000Z",
    updated_at: "2026-12-08T12:00:00.000Z",
  },
  {
    id: "local-operational-continuity-with-ai-2026-12",
    title: "Operational Continuity With AI: Keeping Critical Processes Running When Things Go Wrong",
    slug: "operational-continuity-with-ai",
    category: "Operations",
    author: "Ahmed Warsame",
    author_image: "/images/company/ahmed-warsame-avatar.jpg",
    status: "published",
    date: "Dec 9, 2026",
    read_time: "4 min read",
    image: "/images/blog/operational-continuity-with-ai.svg",
    content: OPERATIONAL_CONTINUITY_HTML,
    created_at: "2026-12-09T12:00:00.000Z",
    updated_at: "2026-12-09T12:00:00.000Z",
  },
];

/** Published local posts, optionally filtered by category. */
export const getLocalPosts = (category?: string): BlogPost[] =>
  LOCAL_POSTS_ENABLED
    ? LOCAL_POSTS.filter((p) => p.status === "published" && (!category || p.category === category))
    : [];
