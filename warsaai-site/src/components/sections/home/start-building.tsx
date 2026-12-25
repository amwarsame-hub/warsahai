import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { EmailComposeDialog } from "@/components/email-compose";
import { appConfig } from "@/utils/app-config";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

/* Visible keyboard focus on the dark section (WCAG 2.1 AA). */
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 focus-visible:ring-offset-black";
const fieldClass =
  "h-12 w-full rounded-md border border-white/20 bg-white/5 px-4 text-white placeholder:text-muted focus:border-brand-sky focus:outline-none";

/**
 * Short two-field brief plus a calendar booking link (WIT-14 item 8), replacing
 * the free-text "quick brief" box. Submitting opens the shared email panel
 * (Gmail / Outlook / email app / copy) rather than a bare mailto:, which opens a
 * blank browser window on PCs with no email app set up.
 */
const StartBuilding = () => {
  const [email, setEmail] = useState("");
  const [process, setProcess] = useState("");
  const [composeOpen, setComposeOpen] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setComposeOpen(true);
  };

  return (
    <section className="bg-black md:py-20 xl:py-24 py-12 scroll-mt-24" id="start-building">
      <Container>
        <div className="mx-auto max-w-[760px] text-center">
          <AnimateOnView once>
            <h2 className="h2 text-white">Tell us the process you want to automate</h2>
          </AnimateOnView>
          <AnimateOnView once delay={0.1}>
            <p className="mt-4 text-lg text-muted">
              Two fields, then send it from Gmail, Outlook or your email app. Prefer to talk? Book a call instead.
            </p>
          </AnimateOnView>

          <AnimateOnView once y={20} delay={0.15}>
            <form onSubmit={handleSubmit} className="mt-8 grid gap-3 text-left md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto]">
              <div>
                <label htmlFor="brief-email" className="mb-1 block text-sm font-medium text-white">
                  Work email
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="brief-process" className="mb-1 block text-sm font-medium text-white">
                  Process to automate
                </label>
                <input
                  id="brief-process"
                  type="text"
                  required
                  maxLength={200}
                  value={process}
                  onChange={(event) => setProcess(event.target.value)}
                  placeholder="e.g. Triage the support inbox into Jira"
                  className={fieldClass}
                />
              </div>
              <div className="flex items-end">
                <Button type="submit" className={`h-12 w-full md:w-auto ${focusRing}`}>
                  {appConfig.cta.secondary}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
            </form>
          </AnimateOnView>

          <AnimateOnView once delay={0.2} className="mt-6">
            <Link
              to={appConfig.cta.bookingHref}
              className={`inline-flex items-center gap-2 rounded-md font-medium text-white underline underline-offset-4 hover:text-brand-sky ${focusRing}`}
            >
              <CalendarDays className="size-5" aria-hidden="true" />
              {appConfig.cta.bookingLabel}
            </Link>
          </AnimateOnView>
        </div>
      </Container>
      <EmailComposeDialog
        open={composeOpen}
        onOpenChange={setComposeOpen}
        subject={`${appConfig.name} — Quick brief`}
        body={`Process to automate: ${process.trim()}\nReply to: ${email.trim()}`}
      />
    </section>
  );
};

export default StartBuilding;
