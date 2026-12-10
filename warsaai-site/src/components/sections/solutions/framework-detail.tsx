import Container from "@/components/container";
import FounderInsight from "@/components/sections/shared/founder-insight";
import SectionHeading from "@/components/sections/shared/section-heading";
import StageFlowDiagram from "@/components/sections/shared/stage-flow-diagram";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { founderGeneralInsight, frameworkStages } from "@/data/solutions";

/** Longer, stage-specific elaboration for the dedicated /framework page only. */
const stageDetails: Record<string, string> = {
  Discover:
    "We start by walking the process with the people who run it today, not just the people who manage it — the real bottlenecks and risks are usually visible only from inside the work.",
  Map:
    "Every step, system, owner and hand-off gets documented as it actually happens, including the exceptions and workarounds nobody writes down. This becomes the blueprint the agent is built against.",
  Automate:
    "Agents are built to run the routine steps the map identified, connected directly into the tools your team already uses — no new system for staff to learn.",
  Govern:
    "Permissions, approval thresholds and audit logging are set before anything goes live, not retrofitted after an incident. This is where the Governed AI Lifecycle takes over for every individual action.",
  Monitor:
    "Every run is watched, every exception is alerted on, and a standing report shows what happened and why — the same discipline trading systems are held to.",
  Optimise:
    "The data from Monitor feeds back into the next cycle: bottlenecks get removed, rules get tightened, and the same method extends to the next process.",
};

/** The full breakdown shown on /framework, below the diagram already summarised on /solutions. */
const FrameworkDetail = () => {
  return (
    <>
      <section className="md:py-20 xl:py-28 py-12 scroll-mt-24">
        <Container className="space-y-8 md:space-y-12">
          <SectionHeading
            eyebrow="The full method"
            title="Six stages, run in order, every time"
            description="Not a one-off audit — a cycle that keeps running after the first agent goes live."
          />
          <StageFlowDiagram stages={frameworkStages} />
        </Container>
      </section>

      <section className="pb-16 md:pb-20 xl:pb-28">
        <Container>
          <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {frameworkStages.map(({ title, icon: Icon }, index) => (
              <li key={title}>
                <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                  <Card className="h-full rounded-lg">
                    <CardContent className="space-y-3">
                      <span className="grid size-10 place-items-center rounded-full bg-brand-sky/40 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-semibold text-foreground">{title}</h3>
                      <p className="text-sm text-muted-foreground">{stageDetails[title]}</p>
                    </CardContent>
                  </Card>
                </AnimateOnView>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FounderInsight quote={founderGeneralInsight} />
    </>
  );
};

export default FrameworkDetail;
