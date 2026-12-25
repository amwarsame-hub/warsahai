import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { founder } from "@/data/founder";
import { governedLifecycleName, governedLifecycleStages } from "@/data/solutions";
import { appConfig } from "@/utils/app-config";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../../container";

/* Visible keyboard focus (WCAG 2.1 AA). */
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 focus-visible:ring-offset-black";

/**
 * Homepage hero (WIT-13 items 2, 3, 5): a specific headline, a real founder photo,
 * and an architecture diagram of how one governed agent action runs, in place of
 * the mock product UI cards that used to sit here.
 */
const Hero = ({ heroRef }: {
  heroRef?: React.RefObject<HTMLElement> | null
}) => {
  return (
    <section ref={heroRef} className="relative bg-black overflow-hidden banner-top-padding md:pb-20 lg:pb-24 pb-12">
      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="text-center lg:text-left">
            <AnimateOnView blur className="mb-4 md:mb-6" delay={0.1}>
              <h1 className="h1 text-white">{appConfig.hero.title}</h1>
              <p className="h5 mt-3 text-brand-sky">{appConfig.hero.subtitle}</p>
            </AnimateOnView>

            <AnimateOnView className="mx-auto mb-6 max-w-2xl md:mb-8 lg:mx-0" delay={0.2}>
              <p className="text-lg text-muted">{appConfig.hero.description}</p>
            </AnimateOnView>

            <StaggerContainer className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <AnimateOnView delay={0.3}>
                <Button asChild className={focusRing}>
                  <Link to="/contact">
                    {appConfig.cta.primary}
                    <ArrowRight className="ml-1 h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
              </AnimateOnView>
              <AnimateOnView delay={0.35}>
                <Button variant="outline" asChild className={`border-white/25 text-white hover:bg-white/10 ${focusRing}`}>
                  <Link to="/#examples">See example workflows</Link>
                </Button>
              </AnimateOnView>
            </StaggerContainer>

            <AnimateOnView delay={0.4} className="mx-auto mt-4 max-w-[560px] lg:mx-0">
              <p className="text-sm text-muted">{appConfig.cta.auditNote}</p>
            </AnimateOnView>

            {/* Real founder photo, in the hero (WIT-13 item 2). */}
            <AnimateOnView delay={0.45} className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
              <Link to="/founder" className={`group flex items-center gap-4 rounded-lg ${focusRing}`}>
                <span className="relative block size-16 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white/10">
                  <img
                    src={founder.photo}
                    alt={`${founder.name}, ${founder.role}`}
                    className="absolute max-w-none w-[247.54%] left-[-65.52%] top-[-19.66%]"
                  />
                </span>
                <span className="text-left">
                  <span className="block font-semibold text-white group-hover:underline">{founder.name}</span>
                  <span className="block text-sm text-muted">{founder.role}, {appConfig.name}</span>
                </span>
              </Link>
            </AnimateOnView>
          </div>

          {/* Architecture diagram: the path one agent action takes (WIT-13 item 3). */}
          <AnimateOnView delay={0.3} className="w-full">
            <figure className="rounded-lg border border-white/15 bg-white/5 p-5 md:p-6">
              <figcaption className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
                How one agent action runs · {governedLifecycleName}
              </figcaption>
              <ol className="relative grid list-none gap-0 p-0">
                {governedLifecycleStages.map(({ title, text, icon: Icon }, index) => {
                  const last = index === governedLifecycleStages.length - 1;
                  return (
                    <li key={title} className="relative flex gap-4 pb-4 last:pb-0">
                      {!last && <span aria-hidden="true" className="absolute left-5 top-10 h-[calc(100%-2.5rem)] w-px bg-white/20" />}
                      <span className="relative grid size-10 shrink-0 place-items-center rounded-md border border-white/20 bg-black text-brand-sky">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="pt-1">
                        <span className="block text-sm font-semibold text-white">
                          {String(index + 1).padStart(2, "0")} · {title}
                        </span>
                        <span className="block text-sm text-muted">{text}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </figure>
          </AnimateOnView>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
