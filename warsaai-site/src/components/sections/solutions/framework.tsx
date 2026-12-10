import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import StageFlowDiagram from "@/components/sections/shared/stage-flow-diagram";
import { frameworkName, frameworkStages } from "@/data/solutions";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * The signature diagram: every engagement moves through these six stages in order,
 * shown as a connected flow rather than a flat card grid so it reads as one continuous
 * method, not six unrelated tips. Used on both the homepage and /solutions, with a
 * link through to the full /framework page for the detailed breakdown.
 */
const Framework = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="framework">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Our method"
          title={frameworkName}
          description="Six stages we follow on every engagement, so automation is introduced safely and keeps improving after launch."
          action={
            <Link to="/framework" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80">
              See the full framework
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <StageFlowDiagram stages={frameworkStages} />
      </Container>
    </section>
  );
};

export default Framework;
