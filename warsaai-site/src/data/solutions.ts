/**
 * Content for the outcome-led homepage sections and the /solutions page:
 * problems we solve, outcomes, example automations (with their workflow steps),
 * the integration map, "Why WarsaAi" and the Operational Continuity Framework.
 * Components read from here so the copy lives in one place.
 */
import {
  Activity,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Compass,
  FileSearch,
  GitBranch,
  Headphones,
  Inbox,
  LineChart,
  Map as MapIcon,
  PlayCircle,
  RefreshCw,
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
  { icon: Timer, title: "Less manual work", text: "Hours of routine admin handed to agents each week." },
  { icon: Clock, title: "Faster responses", text: "Customers hear back in minutes, not days." },
  { icon: ShieldCheck, title: "Fewer errors", text: "The same steps run the same way every time." },
  { icon: FileSearch, title: "Audit visibility", text: "A timestamped record of every decision and action." },
  { icon: Activity, title: "Runs 24/7", text: "Workflows keep moving outside office hours." },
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
