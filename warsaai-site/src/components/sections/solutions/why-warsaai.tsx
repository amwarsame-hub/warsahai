import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { whyWarsaAi } from "@/data/solutions";
import { appConfig } from "@/utils/app-config";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const WhyWarsaAi = () => {
  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="why">
      <Container>
        <div className="grid gap-8 rounded-3xl bg-black p-6 md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 xl:p-14">
          <AnimateOnView once blur>
            <Badge variant="color" className="mb-4">Why {appConfig.name}</Badge>
            <h2 className="h2 text-white">{whyWarsaAi.title}</h2>
            <p className="mt-4 text-lg text-muted">{whyWarsaAi.intro}</p>
            <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
              {whyWarsaAi.credentials.map((item) => (
                <li key={item} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white">
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/company#founder"
              className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-white underline underline-offset-4 hover:text-brand-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
            >
              Meet the founder
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </AnimateOnView>

          <ul className="flex list-none flex-col gap-4 p-0">
            {whyWarsaAi.principles.map(({ title, text }, index) => (
              <li key={title}>
                <AnimateOnView once y={20} delay={0.1 + index * 0.08}>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-muted">{text}</p>
                  </div>
                </AnimateOnView>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};

export default WhyWarsaAi;
