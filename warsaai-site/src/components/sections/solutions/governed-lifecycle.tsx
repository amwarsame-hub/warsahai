import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import StageFlowDiagram from "@/components/sections/shared/stage-flow-diagram";
import { governedLifecycleName, governedLifecycleStages } from "@/data/solutions";

/**
 * The second named model: how any single automated action is actually allowed
 * to run end to end, distinct from the Continuity Framework (which scopes a
 * whole engagement). Shown on /solutions, directly before Why WarsaAi.
 */
const GovernedLifecycle = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="governed-lifecycle">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Every action, governed"
          title={governedLifecycleName}
          description="This is the path every agent action takes, every time — nothing runs outside it."
        />

        <StageFlowDiagram stages={governedLifecycleStages} />
      </Container>
    </section>
  );
};

export default GovernedLifecycle;
