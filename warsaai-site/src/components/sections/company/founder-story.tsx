import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { founder } from "@/data/founder";
import { ArrowDown } from "lucide-react";
import { Fragment } from "react";

/**
 * The founder's journey from trading floors to WarsaAi, with the operational
 * lesson carried forward from each era rather than job titles alone.
 */
const FounderStory = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="founder-story">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="The journey"
          title={`From trading floors to ${founder.name.split(" ")[0]}'s own firm`}
          description="Two decades of operational lessons, carried forward into every agent WarsaAi builds."
        />

        <AnimateOnView once y={30}>
          <ol className="list-none space-y-0 p-0">
            {founder.journey.map(({ era, period, lesson }, index) => {
              const last = index === founder.journey.length - 1;
              return (
                <Fragment key={era}>
                  <li className="flex gap-5 rounded-2xl border border-border bg-card p-5 md:p-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-primary bg-brand-frost text-sm font-semibold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{era}</h3>
                      <p className="text-sm font-medium text-muted-foreground">{period}</p>
                      <p className="mt-2 text-foreground">{lesson}</p>
                    </div>
                  </li>
                  {!last && (
                    <li aria-hidden="true" className="flex justify-center py-1 text-primary">
                      <ArrowDown className="size-5" />
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ol>
        </AnimateOnView>

        <AnimateOnView once y={30} delay={0.1}>
          <div className="rounded-2xl bg-secondary/60 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-foreground">Why AI, why now</h3>
            <p className="mt-2 text-foreground">{founder.whyAI}</p>
          </div>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default FounderStory;
