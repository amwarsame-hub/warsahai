import Container from "@/components/container";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { cn } from "@/lib/utils";
import { founder } from "@/data/founder";
import { Quote } from "lucide-react";

interface FounderInsightProps {
  quote: string;
  className?: string;
}

/**
 * A first-person operational insight from the founder, dropped between sections to break
 * up generic-feeling content with a specific point of view. Not a testimonial —
 * it's Ahmed's own read on why a problem matters, grounded in his trading-ops background.
 * Renders its own section + Container, so it can be dropped straight into a page.
 */
const FounderInsight = ({ quote, className }: FounderInsightProps) => {
  return (
    <section className={cn("py-8 md:py-10", className)}>
      <Container>
        <AnimateOnView once y={30}>
          <figure className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-start md:gap-6 md:p-8">
            <Quote className="size-8 shrink-0 text-brand-sky md:size-10" aria-hidden="true" />
            <div className="flex-1">
              <blockquote className="text-lg leading-relaxed text-foreground md:text-xl">{quote}</blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-secondary">
                  <img
                    src={founder.photo}
                    alt=""
                    aria-hidden="true"
                    className="absolute max-w-none w-[247.54%] left-[-65.52%] top-[-19.66%]"
                  />
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-foreground">{founder.name}</p>
                  <p className="text-muted-foreground">{founder.role}</p>
                </div>
              </figcaption>
            </div>
          </figure>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default FounderInsight;
