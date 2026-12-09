import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { problems } from "@/data/solutions";
import { CheckCircle2, XCircle } from "lucide-react";

const Problems = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="problems">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Problems we solve"
          title="Where manual work is slowing you down"
          description="Most teams don't need more AI. They need these jobs to stop eating their week."
        />

        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map(({ icon: Icon, area, pains, fix }, index) => (
            <li key={area}>
              <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                <Card className="h-full rounded-lg">
                  <CardContent className="flex h-full flex-col gap-4">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-frost text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold text-foreground">{area}</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {pains.map((pain) => (
                        <li key={pain} className="flex items-start gap-2">
                          <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                          <span>{pain}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto flex items-start gap-2 border-t border-border pt-4 text-sm font-medium text-foreground">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{fix}</span>
                    </p>
                  </CardContent>
                </Card>
              </AnimateOnView>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default Problems;
