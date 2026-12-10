/** Founder profile shown on the company and home pages. Contact details come from app-config. */
export const founder = {
  name: "Ahmed Warsame",
  role: "Founder & CEO",
  photo: "/images/company/ahmed-warsame.png",
  tagline:
    "AI Specialist · Electronic Trading · Front-Office Operations · Technology Infrastructure Engineer/Manager · Certified AI Implementation Specialist",
  bio: [
    "Nearly 20 years in the front office at Goldman Sachs, BNP Paribas, and Rothesay — supporting electronic trading across FX, Equities, Fixed Income and Rates, leading client onboarding and infrastructure at institutional scale.",
    "Now applying that same operational rigour to AI — certified across six tools in 2026 and building this community to share what actually works.",
  ],
  /** The journey shown on the Company page's founder story section, in order. */
  journey: [
    {
      era: "Goldman Sachs",
      period: "Electronic Trading",
      lesson:
        "Front-office systems don't get a second chance at launch day. I learned to treat every release as something that has to work correctly the first time, under load, with no quiet rollback plan.",
    },
    {
      era: "BNP Paribas",
      period: "Client Onboarding & Infrastructure",
      lesson:
        "The slowest part of any process is almost never the process itself — it's the one hand-off nobody owns. Fixing that mattered more than adding new tools.",
    },
    {
      era: "Rothesay",
      period: "Technology Infrastructure Leadership",
      lesson:
        "Migrating systems on-prem to cloud taught me that resilience is a design decision, not something you add later. Monitoring and fallbacks have to be there from day one.",
    },
    {
      era: "WarsaAi",
      period: "Founder & CEO",
      lesson:
        "AI agents fail for the same reasons trading systems used to: unclear ownership, no audit trail, no one watching when something breaks. WarsaAi exists to build automation the way critical systems are built — governed, monitored, accountable.",
    },
  ],
  /** Why the move from trading infrastructure into AI automation, for the founder story section. */
  whyAI:
    "I didn't move into AI because it was trendy — I moved into it because I kept seeing the same failure pattern I'd spent two decades fixing in trading systems: processes nobody fully owned, breaking quietly, discovered too late. AI agents can either repeat that pattern at scale or fix it at scale. WarsaAi is my bet on the second outcome.",
  topSkills: [
    "Electronic Trading",
    "Front-Office Operations",
    "Technology Infrastructure Engineer / Manager",
    "Certified AI Implementation Specialist",
    "On-Prem to Cloud Specialist",
    "OMS / EMS Support",
    "Technology Leadership",
  ],
  skillGroups: [
    {
      label: "Markets & Trading",
      items: [
        "FIX Protocol", "Capital Markets", "Equities", "Fixed Income", "FX", "Rates", "Market Data", "Bloomberg",
        "Tradeweb", "MarketAxess", "ICAP", "BondVision", "FXall", "GS Marquee", "Reuters / Refinitiv",
        "SEF Onboarding", "MiFID II", "Dodd-Frank",
      ],
    },
    {
      label: "Technology & Infrastructure",
      items: [
        "On-Prem to Cloud Migration", "System-to-System Migration", "M&A Application Integration",
        "Axway SecureTransport", "SFTP / FTPS / AS2", "IBM Sterling", "Azure", "AWS", "Active Directory",
        "Azure AD / Okta", "PCI DSS", "Salesforce", "Monday.com", "Jira", "Confluence", "ServiceNow",
        "ServiceNow AI Agents", "ITIL",
      ],
    },
  ],
  certifications: {
    label: "AI Certifications — Coursiv 2026",
    items: ["Claude", "Gemini", "DeepSeek", "Jasper AI", "Midjourney", "Lovable"],
  },
  education: [
    { qualification: "Business & Computing / Network Systems", institution: "University of Westminster" },
    { qualification: "Linux System Administration, Perl & Shell Scripting", institution: "City University London" },
    { qualification: "SQL Server Training & Certifications", institution: "Goldman Sachs University" },
    {
      qualification: "AI Tool Certifications — Claude · DeepSeek · Gemini · Jasper AI · Midjourney · Lovable",
      institution: "Coursiv · Master Level · 2026",
    },
  ],
};
