import Container from "@/components/container";
import { EmailLink } from "@/components/email-compose";
import NewsletterForm from "@/components/newsletter-form";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { appConfig } from "@/utils/app-config";
import { ArrowRight, Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

/** Lucide has no TikTok glyph, so this mirrors its icon props (size/className via currentColor). */
const TikTok = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.6 5.82a4.28 4.28 0 0 1-3.03-1.26A4.3 4.3 0 0 1 12.3 1.5h-3.1v13.9a2.6 2.6 0 1 1-1.84-2.49V9.6a5.9 5.9 0 1 0 5.14 5.83V9.08a7.3 7.3 0 0 0 4.1 1.26z" />
  </svg>
);

const socialLinks = [
  { label: "X", href: appConfig.social.x, icon: Twitter },
  { label: "LinkedIn", href: appConfig.social.linkedin, icon: Linkedin },
  { label: "YouTube", href: appConfig.social.youtube, icon: Youtube },
  { label: "TikTok", href: appConfig.social.tiktok, icon: TikTok },
  { label: "Facebook", href: appConfig.social.facebook, icon: Facebook },
  { label: "Instagram", href: appConfig.social.instagram, icon: Instagram },
];

type FooterLink = { title: string; href?: string; external?: boolean; badge?: string; /** Opens the shared email panel. */ email?: boolean };
type FooterGroup = { heading: string; links: FooterLink[]; more?: FooterLink };

/** Four grouped columns, about 20 links (WIT-14 item 8, down from about 35). Legal links sit in the bottom bar. */
const linkGroups: FooterGroup[] = [
  {
    heading: "Solutions",
    links: [
      { title: "All solutions", href: "/solutions" },
      { title: "Services", href: "/features" },
      { title: "Our Framework", href: "/framework" },
      { title: "Pricing", href: "/pricing" },
      { title: appConfig.cta.primary, href: "/contact" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { title: "Academy", href: "/academy" },
      { title: "In-House Training", href: "/training" },
      { title: "Workflow Library", href: "/workflows" },
      { title: "Prompt Library", href: "/prompts" },
      { title: "Blog", href: "/blog" },
      { title: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Trust",
    links: [
      { title: "Governance & audit logging", href: "/governance" },
      { title: "Security", href: "/security" },
      { title: "Data Handling", href: "/data-handling" },
      { title: "AI Ethics", href: "/ai-ethics" },
      { title: "How we deliver", href: "/implementation" },
    ],
  },
  {
    heading: "Company",
    links: [
      { title: "About us", href: "/company" },
      { title: "Meet the Founder", href: "/founder" },
      { title: "Contact us", href: "/contact" },
      { title: appConfig.contact.email, email: true },
      { title: appConfig.contact.phone, href: `tel:${appConfig.contact.phone.replace(/s+/g, "")}`, external: true },
    ],
  },
];

const linkClass = "text-muted hover:text-white transition-colors [overflow-wrap:anywhere]";

const FooterItem = ({ link }: { link: FooterLink }) => {
  const label = (
    <>
      {link.title}
      {link.badge && (
        <span className="ml-1.5 inline-block rounded-full bg-primary/20 px-2 py-px align-[2px] text-[11px] font-medium text-primary">
          {link.badge}
        </span>
      )}
    </>
  );
  if (link.email) return <EmailLink className={linkClass}>{label}</EmailLink>;
  if (!link.href) return <span className="text-muted">{label}</span>;
  if (link.external) return <a href={link.href} className={linkClass}>{label}</a>;
  return <Link to={link.href} className={linkClass}>{label}</Link>;
};

const Footer = () => {

  return (
    <footer className="relative bg-black text-white pt-20 md:pt-24 pb-8">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16 mb-12">
          <div className="space-y-8 max-w-[310px] shrink-0">
            <div>
              <Link to="/">
                <img className="mb-6 h-16 w-auto" src={appConfig.logo} alt={appConfig.name} />
              </Link>
              <p className="text-muted">
                {appConfig.hero.title} {appConfig.contact.location}.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-white">Follow us on</p>
              <div className="flex gap-2">
                {socialLinks.map(({ label, href, icon: Icon }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${appConfig.name} on ${label}`}
                      className="grid size-9 place-items-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10"
                    >
                      <Icon className="size-4" />
                    </a>
                  ) : (
                    <span
                      key={label}
                      title={`${label} link coming soon`}
                      aria-hidden="true"
                      className="grid size-9 place-items-center rounded-lg border border-white/10 text-white/40"
                    >
                      <Icon className="size-4" />
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Grouped link columns */}
          <AnimateOnView once delay={0.1} className="flex-1 lg:max-w-[860px]">
            <nav aria-label="Footer" className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
              {linkGroups.map((group) => (
                <div key={group.heading} className="min-w-0">
                  <h3 className="text-lg font-bold text-white mb-5">{group.heading}</h3>
                  <ul className="space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.title}>
                        <FooterItem link={link} />
                      </li>
                    ))}
                  </ul>
                  {group.more?.href && (
                    <Link
                      to={group.more.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-white transition-colors"
                    >
                      {group.more.title} <ArrowRight className="size-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </AnimateOnView>
        </div>

        {/* Newsletter strip */}
        <AnimateOnView
          once
          delay={0.2}
          className="border-t border-white/10 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h3 className="text-lg font-semibold mb-1">
              Stay updated with {appConfig.name}
            </h3>
            <p className="text-sm text-muted">
              Get the latest insights on AI strategy and implementation.
            </p>
          </div>
          <div className="w-full md:max-w-[380px]">
            <NewsletterForm
              buttonVariant="secondary"
              buttonClassName="bg-white text-black hover:bg-white/90 px-4 h-10"
              inputClassName="bg-foreground"
              formClassName="flex"
              gap="gap-1"
            />
          </div>
        </AnimateOnView>

        {/* Bottom Bar: Copyright and Legal Links */}
        <AnimateOnView
          once
          delay={0.3}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-muted text-center md:text-left">
              © {new Date().getFullYear()} {appConfig.name}. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/privacy-policy"
                className="text-sm text-muted hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-&-condition"
                className="text-sm text-muted hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                to="/cookie-policy"
                className="text-sm text-muted hover:text-white transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </AnimateOnView>
      </Container>
    </footer>
  );
};

export default Footer;
