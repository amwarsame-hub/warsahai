import Container from "@/components/container";
import FounderInsight from "@/components/sections/shared/founder-insight";
import PageHero from "@/components/sections/shared/page-hero";
import SectionHeading from "@/components/sections/shared/section-heading";
import WorkflowDiagram from "@/components/sections/solutions/workflow-diagram";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { exampleAutomations } from "@/data/solutions";
import { appConfig } from "@/utils/app-config";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

interface SolutionDetailProps {
  /** Must match an id in exampleAutomations. */
  id: string;
}

/**
 * Shared template for each agent's dedicated page (/solutions/<id>). The four thin
 * page files in src/pages/solutions/ each render this with their own id.
 */
const SolutionDetail = ({ id }: SolutionDetailProps) => {
  const automation = exampleAutomations.find((item) => item.id === id);
  if (!automation) return null;

  const {
    icon: Icon,
    title,
    audience,
    does,
    flow,
    tools,
    problem,
    outcomeMetrics,
    founderInsight,
    currentState,
    automatedState,
    timeSavings,
    riskReduction,
  } = automation;
  const otherAutomations = exampleAutomations.filter((item) => item.id !== id);

  return (
    <>
      <PageHero badges={[audience, "Governed AI workflow"]} title={title} subtitle={problem}>
        <AnimateOnView delay={0.4}>
          <Button asChild>
            <Link to="/contact">
              {appConfig.cta.primary}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </Button>
        </AnimateOnView>
        <AnimateOnView delay={0.5}>
          <Button variant="outline" asChild className="border-white/25 text-white hover:bg-white/10">
            <Link to="/solutions">All solutions</Link>
          </Button>
        </AnimateOnView>
      </PageHero>

      <section className="md:py-20 xl:py-28 py-12 scroll-mt-24">
        <Container className="space-y-10 md:space-y-14">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <SectionHeading eyebrow="What it does" title="Built to run without supervision" />
              <ul className="mt-6 grid gap-3 text-foreground">
                {does.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Connects to:</span> {tools.join(" · ")}
              </p>
            </div>

            <div className="rounded-xl bg-secondary/60 p-4 md:p-6">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                How it flows
              </p>
              <WorkflowDiagram steps={flow} vertical />
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Before &amp; after" title="What actually changes" />
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Before</p>
                <p className="mt-2 text-foreground">{currentState}</p>
              </div>
              <div className="rounded-xl border border-primary/30 bg-brand-sky/10 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">After</p>
                <p className="mt-2 text-foreground">{automatedState}</p>
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <p className="rounded-xl bg-secondary/60 p-4 text-sm text-foreground">
                <span className="font-medium text-foreground">Time savings:</span> {timeSavings}
              </p>
              <p className="rounded-xl bg-secondary/60 p-4 text-sm text-foreground">
                <span className="font-medium text-foreground">Risk reduction:</span> {riskReduction}
              </p>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Outcomes" title="What changes once it's live" />
            <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-3">
              {outcomeMetrics.map(({ label, text }, index) => (
                <li key={label}>
                  <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                    <Card className="h-full rounded-lg">
                      <CardContent className="space-y-2">
                        <h3 className="font-semibold text-foreground">{label}</h3>
                        <p className="text-sm text-muted-foreground">{text}</p>
                      </CardContent>
                    </Card>
                  </AnimateOnView>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <FounderInsight quote={founderInsight} />

      <section className="pb-16 md:pb-20 xl:pb-28">
        <Container>
          <SectionHeading eyebrow="Keep exploring" title="Other solutions" />
          <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {otherAutomations.map((other, index) => (
              <li key={other.id}>
                <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                  <Link
                    to={`/solutions/${other.id}`}
                    className="flex h-full flex-col gap-2 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"
                  >
                    <other.icon className="size-5 text-primary" aria-hidden="true" />
                    <span className="font-semibold text-foreground">{other.title}</span>
                    <span className="text-sm text-muted-foreground">{other.audience}</span>
                  </Link>
                </AnimateOnView>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
};

export default SolutionDetail;
