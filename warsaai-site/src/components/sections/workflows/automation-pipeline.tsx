import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { automationPipelineFlows, automationPipelineStages } from "@/data/academy-content";
import { ArrowRight } from "lucide-react";

const AutomationPipeline = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="pipeline">
      <Container className="space-y-10 md:space-y-14">
        <SectionHeading
          eyebrow="How it actually runs"
          title="One automation pipeline, five jobs it already does"
          description="A single gateway sits between your website and the tools you already use — CRM, AI, payments, email — so each of these runs itself end to end."
        />

        <AnimateOnView once y={30}>
          <ol className="flex flex-col gap-3 rounded-lg bg-card p-4 md:p-6 lg:flex-row lg:items-stretch lg:gap-0">
            {automationPipelineStages.map((stage, index) => (
              <li key={stage.title} className="flex flex-1 items-center gap-3 lg:flex-col lg:items-stretch lg:gap-0">
                <div className="flex-1 rounded-xl bg-brand-frost p-4 lg:p-5">
                  <p className="font-semibold text-foreground">{stage.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{stage.text}</p>
                </div>
                {index < automationPipelineStages.length - 1 && (
                  <ArrowRight className="size-5 shrink-0 text-primary lg:mx-2 lg:self-center lg:rotate-0" />
                )}
              </li>
            ))}
          </ol>
        </AnimateOnView>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {automationPipelineFlows.map((flow, index) => (
            <li key={flow.num}>
              <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                <Card className="h-full rounded-lg">
                  <CardContent className="flex h-full flex-col gap-3">
                    <span className="font-heading text-[44px] font-semibold leading-none text-brand-sky">{flow.num}</span>
                    <h3 className="text-lg font-semibold text-foreground">{flow.title}</h3>
                    <p className="text-sm font-medium text-primary">{flow.meta}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{flow.text}</p>
                  </CardContent>
                </Card>
              </AnimateOnView>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default AutomationPipeline;
