import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { frameworkName, frameworkStages } from "@/data/solutions";

const Framework = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="framework">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Our method"
          title={frameworkName}
          description="Six stages we follow on every engagement, so automation is introduced safely and keeps improving after launch."
        />

        <ol className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {frameworkStages.map(({ title, text }, index) => (
            <li key={title}>
              <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                <div className="relative h-full rounded-lg border border-border bg-card p-5">
                  <span className="font-heading text-[40px] font-semibold leading-none text-brand-sky">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </AnimateOnView>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default Framework;
