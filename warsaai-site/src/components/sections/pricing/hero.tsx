import Container from "@/components/container";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";

const PricingHero = () => {
  return (
    <section className="relative bg-black overflow-hidden banner-top-padding pb-8 md:pb-12">
      <Container className="relative z-10">
        {/* Main headline */}
        <AnimateOnView once blur className="text-center max-w-4xl mx-auto" delay={0.1}>
          <h1 className="h1 text-white">
            Flexible services. Clear scope.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Every engagement is scoped and quoted after a free AI Audit, so you know the deliverables, timeline and cost before anything starts.
          </p>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default PricingHero;

