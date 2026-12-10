import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import StageFlowDiagram from "@/components/sections/shared/stage-flow-diagram";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { readinessLevels, readinessModelName } from "@/data/solutions";
import { Download } from "lucide-react";

/**
 * The third named model: where an organisation sits on the path to governed
 * automation. Shown directly below the Opportunity Scorecard, whose result
 * links down to this section via the #readiness-model anchor.
 */
const ReadinessModel = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="readiness-model">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Where you stand today"
          title={readinessModelName}
          description="Five levels on the path to governed automation. The Opportunity Scorecard above gives you a quick read on where your organisation sits."
        />

        <StageFlowDiagram stages={readinessLevels} />

        <AnimateOnView once delay={0.1}>
          <Button variant="outline" asChild>
            <a href="/images/solutions/readiness-model.svg" download="warsaai-automation-readiness-model.svg">
              <Download className="size-4" aria-hidden="true" />
              Download the model
            </a>
          </Button>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default ReadinessModel;
