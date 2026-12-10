import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { founder } from "@/data/founder";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * A compact teaser for the Company page that points to the dedicated /founder
 * page, which carries the full profile (skills, journey, insight) — kept here
 * once rather than duplicated across both pages.
 */
const FounderTeaser = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="founder">
      <Container>
        <AnimateOnView once y={30}>
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-6 text-center md:flex-row md:gap-8 md:p-10 md:text-left">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-secondary ring-4 ring-background md:size-32">
              <img
                src={founder.photo}
                alt={`${founder.name}, ${founder.role}`}
                className="absolute max-w-none w-[247.54%] left-[-65.52%] top-[-19.66%]"
              />
            </div>
            <div className="flex-1">
              <h2 className="h3 text-foreground">{founder.name}</h2>
              <p className="mt-1 text-muted-foreground">{founder.tagline}</p>
              <p className="mt-4 text-foreground">{founder.bio[0]}</p>
            </div>
            <Button asChild className="shrink-0">
              <Link to="/founder">
                Meet the founder
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default FounderTeaser;
