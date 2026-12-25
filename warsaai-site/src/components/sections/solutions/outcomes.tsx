import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { outcomes } from "@/data/solutions";

const Outcomes = () => {
  return (
    <section className="bg-brand-ink md:py-20 xl:py-28 py-12 scroll-mt-24" id="outcomes">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          inverted
          title="Outcomes you can measure"
          description="Hours handed back each week, response times and a complete audit trail: the numbers we report on, not how clever the AI is."
        />

        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {outcomes.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-lg border border-white/10 bg-white/5 p-5">
                  <Icon className="size-6 text-brand-sky" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </AnimateOnView>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default Outcomes;
