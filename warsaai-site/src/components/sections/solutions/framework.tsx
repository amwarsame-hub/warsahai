import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { frameworkName, frameworkStages } from "@/data/solutions";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";

/**
 * The signature diagram: every engagement moves through these six stages in order,
 * shown as a connected flow rather than a flat card grid so it reads as one continuous
 * method, not six unrelated tips. Used on both the homepage and /solutions.
 */
const Framework = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="framework">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Our method"
          title={frameworkName}
          description="Six stages we follow on every engagement, so automation is introduced safely and keeps improving after launch."
        />

        <AnimateOnView once y={30}>
          <div className="rounded-2xl border border-border bg-card p-4 md:p-8">
            <ol className="flex list-none flex-col gap-0 p-0 lg:flex-row lg:items-start">
              {frameworkStages.map(({ title, text, icon: Icon }, index) => {
                const last = index === frameworkStages.length - 1;
                return (
                  <Fragment key={title}>
                    <li className="flex gap-4 py-4 lg:flex-1 lg:flex-col lg:items-center lg:gap-0 lg:py-0 lg:text-center">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-primary bg-brand-frost text-primary lg:size-14">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <div className="lg:mt-4">
                        <p className="font-heading text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-0.5 text-lg font-semibold text-foreground">{title}</h3>
                        <p className="mt-1 max-w-[16rem] text-sm text-muted-foreground lg:mx-auto">{text}</p>
                      </div>
                    </li>
                    {!last && (
                      <li aria-hidden="true" className="flex items-center justify-center py-1 text-primary lg:mt-6 lg:py-0">
                        <ArrowDown className="size-5 lg:hidden" />
                        <ArrowRight className="hidden size-5 lg:block" />
                      </li>
                    )}
                  </Fragment>
                );
              })}
            </ol>
          </div>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default Framework;
