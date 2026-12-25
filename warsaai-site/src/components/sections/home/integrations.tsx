import Container from "@/components/container";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { integrationApps, NamedIcon } from "@/data/integrations";
import { getPlatform } from "@/data/platforms";
import { useIsMobile } from "@/hooks/use-mobile";
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

interface LogoItem {
  app: NamedIcon;
  x: number;
  y: number;
  scrollThreshold: number;
}

// Centre points (in % of the viewport) for each app tile, kept clear of the heading.
const desktopPositions = [
  [18, 16], [50, 14], [82, 16], [32, 30], [68, 30],
  [32, 72], [68, 72], [18, 86], [50, 88], [82, 86],
];
const mobilePositions = [
  [27, 12], [73, 12], [27, 22], [73, 22], [50, 32],
  [50, 68], [27, 78], [73, 78], [27, 88], [73, 88],
];

const Logo = ({ logo, scrollYProgress, still }: { logo: LogoItem; scrollYProgress: MotionValue<number>; still: boolean }) => {
  const range = [logo.scrollThreshold - 0.15, logo.scrollThreshold];
  // With reduced motion every tile is shown at once instead of revealing on scroll.
  const opacity = useTransform(scrollYProgress, range, still ? [1, 1] : [0, 1], { clamp: true });
  const scale = useTransform(scrollYProgress, range, still ? [1, 1] : [0.8, 1], { clamp: true });
  const Icon = logo.app.icon;
  const brand = getPlatform(logo.app.name).logo;

  return (
    // Centre the positioned box itself (x/y -50%), not just its contents, so long names
    // near the right edge don't stretch the page and cause sideways scroll on phones.
    <motion.div className="absolute" style={{ left: `${logo.x}%`, top: `${logo.y}%`, x: "-50%", y: "-50%", opacity, scale }}>
      <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-background py-1.5 pl-1.5 pr-3 text-xs font-semibold text-foreground shadow-sm sm:text-sm md:gap-3 md:py-2 md:pl-2 md:pr-6 md:text-lg">
        <span className={`flex size-7 items-center justify-center rounded-full md:size-11 ${brand ? "bg-secondary" : "bg-primary text-primary-foreground"}`}>
          {brand ? <img src={brand} alt="" className="size-4 object-contain md:size-5" /> : <Icon className="size-4 md:size-5" />}
        </span>
        {logo.app.name}
      </div>
    </motion.div>
  );
};

const Integrations = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const still = Boolean(useReducedMotion());

  // WIT-14 open check: progress now runs exactly while the panel is pinned ("end end"),
  // so every tile has appeared before the section scrolls away. It used to run to
  // "end start", which left the last tiles revealing after the sticky panel released.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const logos = useMemo<LogoItem[]>(() => {
    const positions = isMobile ? mobilePositions : desktopPositions;
    // Reveal order is shuffled so the tiles appear scattered rather than row by row.
    const order = integrationApps.map((_, index) => index).sort(() => Math.random() - 0.5);
    return integrationApps.map((app, index) => ({
      app,
      x: positions[index % positions.length][0],
      y: positions[index % positions.length][1],
      scrollThreshold: 0.15 + (order[index] / integrationApps.length) * 0.65,
    }));
  }, [isMobile]);

  return (
    <section ref={sectionRef} className="relative bg-card overflow-x-clip" id="integrations" style={{ height: still ? "100vh" : "200vh" }}>
      {/* Sticky centered text container */}
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <Container className="relative z-10">
          <AnimateOnView>
            <h2 className="h2 text-center max-w-[644px] mx-auto mb-4">
              Connect any app you already use
            </h2>
          </AnimateOnView>
        </Container>

        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {logos.map((logo) => (
            <Logo key={logo.app.name} logo={logo} scrollYProgress={scrollYProgress} still={still} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
