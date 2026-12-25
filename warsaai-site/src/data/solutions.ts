/**
 * Content for the outcome-led homepage sections and the /solutions page:
 * problems we solve, outcomes, example automations (with their workflow steps),
 * the integration map, "Why WarsaAi" and the Operational Continuity Framework.
 * Components read from here so the copy lives in one place.
 */
import {
  Activity,
  AlertCircle,
  Banknote,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Compass,
  FileCheck2,
  FileSearch,
  FileText,
  FlaskConical,
  GitBranch,
  Headphones,
  Inbox,
  LineChart,
  Map as MapIcon,
  PlayCircle,
  RefreshCw,
  Server,
  ShieldCheck,
  Timer,
  TrendingUp,
  UserPlus,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { appConfig } from "@/utils/app-config";

export interface Problem {
  icon: LucideIcon;
  area: string;
  pains: string[];
  fix: string;
}

export const problems: Problem[] = [
  {
    icon: Briefcase,
    area: "Operations",
    pains: ["Repetitive manual processes", "Staff overloaded with admin"],
    fix: "Agents take the copy-paste, chasing and data entry off your team's plate.",
  },
  {
    icon: Headphones,
    area: "Customer support",
    pains: ["Too many emails to read", "Slow response times"],
    fix: "Every message is read, sorted and drafted a reply within minutes.",
  },
  {
    icon: Wallet,
    area: "Finance",
    pains: ["Manual reconciliation", "Reporting bottlenecks"],
    fix: "Transactions are matched and reports built on a schedule, with exceptions flagged.",
  },
  {
    icon: ClipboardCheck,
    area: "Compliance",
    pains: ["Missing documentation", "Audit preparation effort"],
    fix: "Every action is logged as it happens, so the evidence is ready before the auditor asks.",
  },
];

export interface Outcome {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const outcomes: Outcome[] = [
  { icon: Timer, title: "Hours saved per week", text: "Routine admin handed to agents, counted per workflow from the run logs." },
  { icon: Clock, title: "Replies in minutes", text: "First response measured in minutes, not days, outside office hours included." },
  { icon: FileSearch, title: "Audit-ready from day one", text: "Every decision and action timestamped and logged from the first live run." },
  { icon: ShieldCheck, title: "Same steps, every time", text: "Fewer re-keying errors and missed hand-offs, because the process runs the same way." },
  { icon: Activity, title: "Runs 24/7", text: "Workflows keep moving outside office hours, with alerts when something needs a person." },
];

export interface ExampleAutomation {
  id: string;
  icon: LucideIcon;
  title: string;
  audience: string;
  does: string[];
  /** Steps in the workflow diagram, in order. */
  flow: string[];
  tools: string[];
  /** Longer problem statement, shown on the agent's own dedicated page. */
  problem: string;
  /** Specific, measurable outcomes for this agent (dedicated page only). */
  outcomeMetrics: { label: string; text: string }[];
  /** A first-person operational insight from the founder, specific to this agent. */
  founderInsight: string;
  /** How the process runs today, before the agent is introduced (dedicated page only). */
  currentState: string;
  /** How the same process runs once the agent is live. */
  automatedState: string;
  timeSavings: string;
  riskReduction: string;
}

export const exampleAutomations: ExampleAutomation[] = [
  {
    id: "email-triage",
    icon: Inbox,
    title: "AI Email Triage Agent",
    audience: "Support and shared inboxes",
    does: ["Reads incoming emails", "Categorises each request", "Drafts a response for review"],
    flow: ["Email arrives", "AI agent reads it", "Classified by type and urgency", "Reply drafted or routed", "Audit log"],
    tools: ["Outlook", "Teams", "CRM"],
    problem:
      "Shared inboxes fill up faster than any one team can read them. Urgent requests sit next to routine ones with no way to tell them apart until someone opens every message — so the customer who needed an answer in ten minutes waits as long as the one who didn't.",
    outcomeMetrics: [
      { label: "First response time", text: "Cut from hours to minutes, outside office hours included." },
      { label: "Triage accuracy", text: "Every message categorised and routed the same way, every time." },
      { label: "Review, not re-typing", text: "Staff approve or edit a drafted reply instead of writing from scratch." },
    ],
    founderInsight:
      "In front-office support, a message that sits in a shared inbox for an hour is already a problem. The fix isn't always more people — it's making sure every message gets read, sorted and routed the same way, every time, whether it's 9am or 3am.",
    currentState:
      "A shared inbox is read in batches by whoever has time. Urgent and routine messages sit in the same unsorted queue, so priority depends on who opens it and when.",
    automatedState:
      "Every message is read the moment it arrives, categorised by type and urgency, and either routed to the right person with a drafted reply ready to approve, or flagged for direct attention.",
    timeSavings: "First response time cut from hours to minutes, including outside office hours.",
    riskReduction: "Nothing sits unread in a shared inbox waiting for someone to notice it.",
  },
  {
    id: "client-onboarding",
    icon: UserPlus,
    title: "Client Onboarding Agent",
    audience: "Operations and account teams",
    does: ["Collects documents", "Tracks progress", "Escalates missing items"],
    flow: ["New client signed", "Document checklist sent", "Uploads checked", "Chases or escalates gaps", "Audit log"],
    tools: ["SharePoint", "Outlook", "CRM"],
    problem:
      "A signed deal doesn't make a client live — the paperwork does. The slowest part of onboarding is almost never the checklist itself; it's the one missing document nobody noticed until the client asked why they still can't use the service.",
    outcomeMetrics: [
      { label: "Time to live", text: "Clients move from signed to active faster, with fewer stalled files." },
      { label: "Nothing falls through", text: "Missing items are chased automatically, not discovered weeks later." },
      { label: "Consistent checklist", text: "Every client gets the same document requirements, tracked the same way." },
    ],
    founderInsight:
      "I spent years onboarding institutional clients onto trading platforms — the slow part was never the paperwork itself, it was chasing the one missing document nobody had flagged. An agent that tracks and escalates gaps removes exactly that kind of hidden delay.",
    currentState:
      "A document checklist is emailed out, then tracked informally — a spreadsheet, a memory, a follow-up email when someone remembers. Gaps surface only when the client asks why they're still not live.",
    automatedState:
      "The checklist is sent automatically, uploads are checked against it in real time, and missing items are chased and escalated on a schedule — with every step logged.",
    timeSavings: "Clients move from signed to active faster, with fewer stalled files sitting unnoticed.",
    riskReduction: "Missing documents are chased automatically instead of being discovered weeks later.",
  },
  {
    id: "knowledge-assistant",
    icon: BookOpen,
    title: "Knowledge Assistant",
    audience: "Any team with internal documentation",
    does: ["Searches internal documentation", "Answers staff questions instantly", "Cites the source document"],
    flow: ["Question asked", "Searches your documents", "Answer with sources", "Flags gaps to an owner", "Audit log"],
    tools: ["Teams", "SharePoint", "Confluence"],
    problem:
      "The answer usually already exists somewhere — in a wiki page, a policy doc, a thread from eighteen months ago. The cost isn't writing it down twice; it's the time every new question spends waiting for someone who remembers where it lives.",
    outcomeMetrics: [
      { label: "Answered in seconds", text: "Staff get a sourced answer without opening a ticket or pinging a colleague." },
      { label: "Always cited", text: "Every answer links back to the document it came from, so it can be checked." },
      { label: "Gaps get surfaced", text: "Unanswerable questions are flagged to an owner instead of going unanswered." },
    ],
    founderInsight:
      "The best infrastructure teams I worked with weren't the ones with the most documentation — they were the ones where anyone could actually find the answer in under a minute. That's the bar this agent is built to.",
    currentState:
      "A new question means opening Teams and asking whoever might know, or searching three different systems and hoping the answer is current.",
    automatedState:
      "The question is answered in seconds, sourced directly from your documentation, with the originating document linked so the answer can be checked.",
    timeSavings: "Staff get a sourced answer without opening a ticket or waiting on a colleague.",
    riskReduction: "Unanswerable questions are flagged to an owner instead of being guessed at or going unanswered.",
  },
  {
    id: "operations-monitoring",
    icon: LineChart,
    title: "Operations Monitoring Agent",
    audience: "Ops, finance and IT",
    does: ["Watches key processes", "Creates alerts when something breaks", "Produces daily reports"],
    flow: ["Process runs", "Agent checks the result", "Exception detected", "Alert and ticket raised", "Audit log"],
    tools: ["Power Automate", "ERP", "ServiceNow"],
    problem:
      "Most teams find out a process failed when someone notices the output is missing or wrong — hours or days after it happened. By then the backlog has already built up and the fix starts from behind.",
    outcomeMetrics: [
      { label: "Caught in real time", text: "Exceptions are flagged the moment they happen, not in next week's report." },
      { label: "Fewer surprises", text: "A ticket is raised automatically, with the context needed to act on it." },
      { label: "Daily visibility", text: "A standing report shows what ran, what didn't, and why." },
    ],
    founderInsight:
      "Trading systems don't get the luxury of finding out about a problem the next morning. Operational monitoring in a business context should work the same way — an exception gets flagged the moment it happens, not discovered in a weekly report.",
    currentState:
      "A process runs unattended, and a failure is noticed only when someone downstream spots that the output is missing or wrong — often a day or more later.",
    automatedState:
      "Every run is checked against what it should have produced. An exception raises an alert and a ticket immediately, with the context needed to fix it, and a daily report shows what ran and what didn't.",
    timeSavings: "Exceptions are caught the moment they happen instead of surfacing in next week's report.",
    riskReduction: "A backlog can't quietly build up behind a failure nobody has noticed yet.",
  },
  {
    id: "compliance-workflow",
    icon: FileCheck2,
    title: "Compliance Workflow Agent",
    audience: "Compliance, risk and audit teams",
    does: ["Tracks evidence for every control", "Chases outstanding sign-offs", "Builds the audit file as work happens"],
    flow: ["Control due", "Evidence requested", "Sign-off chased if late", "Evidence logged", "Audit log"],
    tools: ["SharePoint", "Outlook", "ServiceNow"],
    problem:
      "Audit evidence usually gets assembled after the fact — someone spends days before the audit pulling together sign-offs and documents that should have been captured as the work happened.",
    outcomeMetrics: [
      { label: "Always audit-ready", text: "Evidence is captured as each control runs, not reconstructed afterwards." },
      { label: "Fewer late sign-offs", text: "Outstanding approvals are chased automatically, before they become overdue." },
      { label: "Less audit prep", text: "The file is already built when the auditor asks for it." },
    ],
    founderInsight:
      "In regulated trading environments, the audit trail isn't optional paperwork — it's built into how the system runs. Compliance automation should work the same way: evidence captured as the control happens, not assembled under deadline pressure afterwards.",
    currentState:
      "Evidence for each control lives wherever the person who ran it happened to save it. Before an audit, someone spends days chasing sign-offs and reconstructing what happened and when.",
    automatedState:
      "Each control's evidence and sign-off are logged the moment they happen. Outstanding approvals are chased automatically, and the audit file is already complete when it's needed.",
    timeSavings: "Audit preparation drops from days of reconstruction to a file that's already built.",
    riskReduction: "A missed or late sign-off is caught and chased immediately, not discovered during the audit itself.",
  },
  {
    id: "it-automation",
    icon: Server,
    title: "IT Automation Agent",
    audience: "IT and infrastructure teams",
    does: ["Triages incoming service desk tickets", "Handles routine access requests", "Tracks assets and licence renewals"],
    flow: ["Ticket or request raised", "AI agent classifies and prioritises", "Routine requests actioned directly", "Complex cases escalated to IT staff", "Audit log"],
    tools: ["ServiceNow", "Jira", "Microsoft 365", "Okta"],
    problem:
      "IT service desks spend as much time sorting tickets as resolving them. A password reset and a production outage land in the same queue, and the team finds out which was urgent only after opening both.",
    outcomeMetrics: [
      { label: "Faster resolution", text: "Routine requests — password resets, access grants — are actioned without waiting in the general queue." },
      { label: "Consistent triage", text: "Every ticket is classified and prioritised the same way, whoever raised it." },
      { label: "Nothing missed", text: "Asset and licence renewals are tracked automatically instead of surfacing as a surprise invoice." },
    ],
    founderInsight:
      "Running infrastructure for trading systems taught me that most IT tickets aren't technically hard — they're just slow, because someone has to notice, classify and route them before anyone can act. An agent that does that triage step removes the biggest single delay in the service desk.",
    currentState:
      "Tickets land in a shared queue and are picked up in the order they arrive, or whenever someone has time, regardless of urgency.",
    automatedState:
      "Each ticket is classified and prioritised the moment it's raised. Routine requests are actioned directly; anything unusual is escalated with the context already attached.",
    timeSavings: "Routine access and account requests are resolved without sitting in the general ticket queue.",
    riskReduction: "Licence and asset renewals are tracked automatically, so nothing lapses unnoticed.",
  },
  {
    id: "finance-automation",
    icon: Banknote,
    title: "Finance Automation Agent",
    audience: "Finance and accounts teams",
    does: ["Reconciles transactions against statements", "Flags variances for review", "Prepares recurring reports on schedule"],
    flow: ["Transactions and invoices arrive", "Agent matches them against records", "Variances flagged for review", "Reports generated on schedule", "Audit log"],
    tools: ["QuickBooks", "Xero", "Excel", "Sage"],
    problem:
      "Month-end closes slow down for the same reason every month: someone has to manually match transactions against statements and chase down whatever doesn't line up, usually under deadline pressure.",
    outcomeMetrics: [
      { label: "Faster close", text: "Reconciliation runs continuously instead of being batched into an end-of-month scramble." },
      { label: "Variances caught early", text: "Mismatches are flagged as they appear, not discovered during the close." },
      { label: "Reports on time, every time", text: "Recurring reports are generated on schedule without anyone needing to remember to run them." },
    ],
    founderInsight:
      "In trading operations, a reconciliation break that sits unflagged for a day is a serious problem — the same logic applies to finance teams, just at a slower clock speed. Catching the variance the moment it appears, instead of at month-end, is the whole point.",
    currentState:
      "Transactions are reconciled in a batch at month-end, with variances discovered and chased down under the pressure of a closing deadline.",
    automatedState:
      "Transactions are matched against statements as they arrive. Variances are flagged for review immediately, and recurring reports are built and delivered on schedule.",
    timeSavings: "Month-end reconciliation shifts from a multi-day scramble to a short review of pre-flagged exceptions.",
    riskReduction: "A mismatch is caught the day it appears, not discovered weeks later during the close.",
  },
];

/** A general operational insight from the founder, shown near the Problems/Framework sections. */
export const founderGeneralInsight =
  "Most automation failures I've seen were never really technology failures — they were workflow failures: unclear ownership, missed hand-offs, a step nobody double-checked. That's why every engagement starts with mapping how the work actually happens today, before a single agent gets built.";

/** Integration map: groups shown on the architecture diagram. */
export const integrationGroups: { label: string; items: string[] }[] = [
  { label: "Microsoft 365", items: ["Outlook", "Teams", "SharePoint", "Power Automate"] },
  { label: "Business systems", items: ["CRM (HubSpot, Salesforce)", "ERP", "Finance and billing"] },
  { label: "Service and work", items: ["ServiceNow", "Jira", "Confluence", "Monday.com"] },
];

export const whyWarsaAi = {
  title: "Built by someone who has run critical systems",
  intro:
    `Plenty of AI consultants hold AI certificates. Very few have spent two decades keeping production trading systems running. ${appConfig.name} brings that operational discipline to every agent it builds.`,
  credentials: [
    "Goldman Sachs",
    "BNP Paribas",
    "Rothesay",
    "Electronic trading operations",
    "Front-office technology",
    "Infrastructure leadership",
  ],
  principles: [
    { title: "Governance first", text: "Clear ownership, access by role and human sign-off on decisions that matter." },
    { title: "Auditability", text: "Every action an agent takes is logged, timestamped and explainable." },
    { title: "Operational resilience", text: "Monitoring, alerting and fallbacks designed in from day one, the way trading systems are run." },
  ],
};

export const frameworkName = `${appConfig.name} Operational Continuity Framework™`;

export const frameworkStages: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Discover", text: "Find the processes that cost the most time and carry the most risk.", icon: Compass },
  { title: "Map", text: "Document each step, owner, system and hand-off as it really runs today.", icon: MapIcon },
  { title: "Automate", text: "Build agents that connect your tools and run the routine steps.", icon: Zap },
  { title: "Govern", text: "Set permissions, approvals and audit logging before go-live.", icon: ShieldCheck },
  { title: "Monitor", text: "Watch every run, alert on exceptions and report on performance.", icon: Activity },
  { title: "Optimise", text: "Use the data to remove bottlenecks and extend to the next process.", icon: TrendingUp },
];

/**
 * A second named model: how any single automated action is actually allowed to run,
 * end to end, rather than how an engagement is scoped (that's the Continuity
 * Framework above). Shown on /solutions.
 */
export const governedLifecycleName = `${appConfig.name} Governed AI Lifecycle™`;

export const governedLifecycleStages: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Request", text: "A task is triggered — by a schedule, an event, or a person.", icon: ClipboardList },
  { title: "Decision", text: "The agent decides what to do next, within limits set in advance.", icon: GitBranch },
  { title: "Approval", text: "Anything above the agreed threshold waits for a human sign-off.", icon: CheckCircle2 },
  { title: "Execution", text: "The approved action runs against your real systems.", icon: PlayCircle },
  { title: "Audit", text: "Every request, decision and action is logged and timestamped.", icon: FileSearch },
  { title: "Improvement", text: "Logs are reviewed to tighten rules and remove unnecessary approvals.", icon: RefreshCw },
];

/**
 * A third named model: where an organisation sits on the path to governed
 * automation. Shown on /solutions directly after the Opportunity Scorecard,
 * whose score maps onto these five levels via readinessLevelFor.
 */
export const readinessModelName = `${appConfig.name} Automation Readiness Model™`;

export const readinessLevels: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Ad Hoc", text: "Work happens the same way it always has — manual, undocumented, and dependent on whoever is available.", icon: AlertCircle },
  { title: "Documented", text: "The process is written down, but it still runs entirely by hand, every time.", icon: FileText },
  { title: "Piloted", text: "One or two steps are automated as a trial, usually the easiest and most visible ones.", icon: FlaskConical },
  { title: "Governed", text: "Automation runs with permissions, approvals and audit logging in place, not just a script someone built.", icon: ShieldCheck },
  { title: "Optimising", text: "Monitoring data feeds back into the process, continuously removing friction and extending automation further.", icon: TrendingUp },
];

/** Maps the Opportunity Scorecard's 0–12 score onto a 1-indexed readiness level. */
export const readinessLevelFor = (score: number): number => {
  if (score >= 11) return 5;
  if (score >= 9) return 4;
  if (score >= 6) return 3;
  if (score >= 3) return 2;
  return 1;
};
