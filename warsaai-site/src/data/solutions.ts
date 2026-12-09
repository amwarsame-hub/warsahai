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
  ClipboardCheck,
  Clock,
  FileSearch,
  Headphones,
  Inbox,
  LineChart,
  ShieldCheck,
  Timer,
  UserPlus,
  Wallet,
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
  },
  {
    id: "client-onboarding",
    icon: UserPlus,
    title: "Client Onboarding Agent",
    audience: "Operations and account teams",
    does: ["Collects documents", "Tracks progress", "Escalates missing items"],
    flow: ["New client signed", "Document checklist sent", "Uploads checked", "Chases or escalates gaps", "Audit log"],
    tools: ["SharePoint", "Outlook", "CRM"],
  },
  {
    id: "knowledge-assistant",
    icon: BookOpen,
    title: "Knowledge Assistant",
    audience: "Any team with internal documentation",
    does: ["Searches internal documentation", "Answers staff questions instantly", "Cites the source document"],
    flow: ["Question asked", "Searches your documents", "Answer with sources", "Flags gaps to an owner", "Audit log"],
    tools: ["Teams", "SharePoint", "Confluence"],
  },
  {
    id: "operations-monitoring",
    icon: LineChart,
    title: "Operations Monitoring Agent",
    audience: "Ops, finance and IT",
    does: ["Watches key processes", "Creates alerts when something breaks", "Produces daily reports"],
    flow: ["Process runs", "Agent checks the result", "Exception detected", "Alert and ticket raised", "Audit log"],
    tools: ["Power Automate", "ERP", "ServiceNow"],
  },
];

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

export const frameworkStages: { title: string; text: string }[] = [
  { title: "Discover", text: "Find the processes that cost the most time and carry the most risk." },
  { title: "Map", text: "Document each step, owner, system and hand-off as it really runs today." },
  { title: "Automate", text: "Build agents that connect your tools and run the routine steps." },
  { title: "Govern", text: "Set permissions, approvals and audit logging before go-live." },
  { title: "Monitor", text: "Watch every run, alert on exceptions and report on performance." },
  { title: "Optimise", text: "Use the data to remove bottlenecks and extend to the next process." },
];
