export const appConfig = {
    name: "WarsaAi",
    description: "WarsaAi designs, builds and integrates custom AI solutions — plus a Saturday live community that takes you from zero to pro with Claude AI.",
    url: "https://www.warsaai.com",
    logo: "/images/common/logo.png",
    favicon: "/favicon.png",
    ogImage: "/og-image.jpg",
    contact: {
        email: "ahmed@warsaai.com",
        phone: "+44 7450 209184",
        location: "London, UK",
        handle: "@warsaa_ai",
    },
    /** Calls to action. One primary action site-wide; the quick brief is the only secondary. */
    cta: {
        primary: "Book an AI Audit",
        secondary: "Send a quick brief",
        briefHref: "/#start-building",
        /** Shown under the primary button in the hero and the closing banner. */
        auditNote: "Free 30-minute conversation by video, phone or in writing. No obligation. You receive a summary of your workflows, the tools to connect and an estimated return on investment.",
        /** Where "Book a call" points. Swap for a calendar booking URL (Calendly, Cal.com, Microsoft Bookings) once one exists. */
        bookingHref: "/contact",
        bookingLabel: "Book a 30-minute call",
    },
    /** Homepage hero copy (WIT-13 item 5). */
    hero: {
        title: "Governed AI automation for regulated operations.",
        subtitle: "Built by an engineer who ran trading infrastructure.",
        description: "We automate repetitive work across operations, support, finance and compliance with AI workflows that plug into the tools you already use, ask a person before anything sensitive happens and log every step.",
    },
    /** Credibility band shown directly under the hero (WIT-13 item 2). */
    credibility: {
        statement: "Nearly 20 years in electronic trading and front-office technology.",
        firms: ["Goldman Sachs", "BNP Paribas", "Rothesay"],
    },
    social: {
        instagram: "https://www.instagram.com/warsaa.ai/",
        youtube: "https://www.youtube.com/channel/UCCJi9JMH5k1wzy6HKEpmcJw",
        x: "https://x.com/warsaai",
        linkedin: "https://www.linkedin.com/in/warsaai-ai-5684a2452/",
        tiktok: "https://www.tiktok.com/@warsaai?lang=en-GB",
        facebook: "https://www.facebook.com/media/set/?set=a.122105358711556201&type=3",
    },
}

/** Builds a mailto: link to the site's contact address. */
export const mailto = (subject: string, body?: string) =>
    `mailto:${appConfig.contact.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`

/**
 * Compose links for one email, for the shared email panel (components/email-compose.tsx).
 * A bare mailto: depends on the visitor's PC having an email app set up; when it does not,
 * browsers open a blank window. Gmail and Outlook on the web always work.
 */
export const composeLinks = ({ to = appConfig.contact.email, subject, body = "" }: { to?: string; subject: string; body?: string }) => {
    const s = encodeURIComponent(subject);
    const b = encodeURIComponent(body);
    const t = encodeURIComponent(to);
    return {
        mailto: `mailto:${to}?subject=${s}${body ? `&body=${b}` : ""}`,
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${t}&su=${s}&body=${b}`,
        outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${t}&subject=${s}&body=${b}`,
        outlookWork: `https://outlook.office.com/mail/deeplink/compose?to=${t}&subject=${s}&body=${b}`,
    };
}
