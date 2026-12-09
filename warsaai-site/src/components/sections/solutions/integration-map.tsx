import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { integrationGroups } from "@/data/solutions";
import { appConfig } from "@/utils/app-config";
import { Bot, FileClock, ShieldCheck } from "lucide-react";

/**
 * Architecture diagram: the systems a client already runs, connected through one
 * governed agent layer that writes to an audit log.
 */
const IntegrationMap = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="integrations">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Architecture"
          title="Works with the systems you already run"
          description="Agents sit between your existing tools. Nothing is ripped out, and every action passes through the same governance and audit layer."
        />

        <AnimateOnView once y={30}>
          <div className="grid items-center gap-4 rounded-3xl border border-border bg-card p-4 md:p-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
            {/* Systems */}
            <div className="grid gap-3">
              {integrationGroups.map((group) => (
                <div key={group.label} className="rounded-xl bg-brand-frost p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{group.label}</p>
                  <ul className="mt-2 flex list-none flex-wrap gap-2 p-0">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-md border border-border bg-card px-2.5 py-1 text-sm text-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Connector line */}
            <div aria-hidden="true" className="mx-auto h-8 w-px bg-primary/40 lg:h-px lg:w-16" />

            {/* Agent layer */}
            <div className="grid gap-3">
              <div className="rounded-xl bg-black p-5 text-white">
                <Bot className="size-6 text-brand-sky" aria-hidden="true" />
                <p className="mt-2 text-lg font-semibold">{appConfig.name} agent layer</p>
                <p className="text-sm text-muted">Reads, decides and acts across your systems.</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-1 font-semibold text-foreground">Governance</p>
                <p className="text-sm text-muted-foreground">Role-based access and human approval on decisions that matter.</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <FileClock className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-1 font-semibold text-foreground">Audit log and monitoring</p>
                <p className="text-sm text-muted-foreground">Every run recorded, every exception alerted.</p>
              </div>
            </div>
          </div>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default IntegrationMap;
