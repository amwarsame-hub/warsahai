import Container from "@/components/container";
import FeatureCard from "@/components/ui/feature-card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { appConfig } from "@/utils/app-config";

type FeatureItem = {
  id: string;
  type: "feature";
  icon: string;
  title: string;
  description: string;
};

type LottieItem = {
  id: string;
  type: "lottie";
};

const items: (FeatureItem | LottieItem)[] = [
  {
    id: "fast-reliable",
    type: "feature",
    icon: "/images/icons/star.svg",
    title: "AI Strategy & Auditing",
    description: "Map manual workflows, assess ROI, and get a practical automation roadmap."
  },
  {
    id: "flex-integrations",
    type: "feature",
    icon: "/images/icons/arrow.svg",
    title: "Custom Implementation",
    description: "Build custom AI agents and integrations that connect your existing apps."
  },
  {
    id: "coin-animation",
    type: "lottie",
  },
  {
    id: "transparent-pricing",
    type: "feature",
    icon: "/images/icons/tag.svg",
    title: "Optimisation & Scaling",
    description: "Latency tuning, accuracy scoring, and scale architecture as you grow."
  },
  {
    id: "global-reach",
    type: "feature",
    icon: "/images/icons/globe.svg",
    title: "Social Media Campaign & Automation",
    description: "Content, scheduling and analytics with fewer manual exceptions to handle."
  },
];

const Features = ({ heroRef }: { heroRef?: React.RefObject<HTMLElement> | null }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lottieContainerRef = useRef<HTMLDivElement>(null);
  // `anchored` is false when the hero has no [data-logo-anchor] (removed with the mock UI
  // cards in WIT-13): the logo then stays in its card instead of flying over the hero.
  const [offset, setOffset] = useState({ x: 0, y: 0, anchored: false });

  const [isDesktop, setIsDesktop] = useState(false);

  // Check for desktop on mount and resize
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    return () => {
      window.removeEventListener("resize", checkDesktop);
    };
  }, []);

  // Lottie Scroll Animation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"]
  });

  useEffect(() => {
    const calculateOffset = () => {
      if (!heroRef?.current || !lottieContainerRef.current) return;

      const heroRect = heroRef.current.getBoundingClientRect();
      const containerRect = lottieContainerRef.current.getBoundingClientRect();

      const heroCenterX = heroRect.left + heroRect.width / 2;

      // From md up the previews sit side by side: start the logo in the gap between them, so it
      // stays clear of the hero copy whatever its length. Phones keep the original placement.
      const anchor = window.innerWidth >= 768 ? heroRef.current.querySelector<HTMLElement>("[data-logo-anchor]") : null;
      const anchorRect = anchor?.getBoundingClientRect();
      const heroCenterY = anchorRect
        ? anchorRect.top + anchorRect.height / 2 + window.scrollY
        : heroRect.top + heroRect.height / 2 + window.scrollY + 250;

      const containerCenterX = containerRect.left + containerRect.width / 2;
      const containerCenterY = containerRect.top + containerRect.height / 2 + window.scrollY;

      const offsetX = heroCenterX - containerCenterX;
      const offsetY = heroCenterY - containerCenterY;

      setOffset({ x: offsetX, y: offsetY, anchored: Boolean(anchor) });
    };

    const timeoutId = setTimeout(() => {
      calculateOffset();
    }, 100);

    window.addEventListener("resize", calculateOffset);
    window.addEventListener("scroll", calculateOffset);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", calculateOffset);
      window.removeEventListener("scroll", calculateOffset);
    };
  }, [heroRef]);

  const x = useTransform(scrollYProgress, [0, 1], [offset.x, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [offset.y, 0]);
  // The logo starts enlarged between the hero previews and settles into its card.
  const scale = useTransform(scrollYProgress, [0, 1], [1.7, 1]);

  return (
    <section ref={sectionRef} className="md:pt-20 xl:pt-[100px] pt-12 md:pb-20 pb-12" id="features">
      <Container className="md:space-y-10 xl:space-y-2xl space-y-8">
        {/* Section header */}
        <AnimateOnView>
          <h2 className="h4 text-center max-w-[389px] mx-auto mb-4">
            What we do, from audit to scale
          </h2>
        </AnimateOnView>

        {/* Features grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-6 lg:grid-cols-5 gap-4 relative">
          {items.map((item, index) => {
            if (item.type === "lottie") {
              return (
                <div
                  key={item.id}
                  className="w-full lg:col-span-1 sm:col-span-2 col-span-1"
                >
                  <Card className="h-full flex flex-col justify-between gap-4 rounded-lg">
                    <CardContent className="h-full flex items-center justify-center p-0 sm:p-6">
                      <div ref={lottieContainerRef} className="w-32 h-32 sm:w-40 sm:h-40 md:w-full md:h-full relative">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={isDesktop && offset.anchored ? { x, y, scale } : {}}>
                          <img
                            src={appConfig.logo}
                            alt={`${appConfig.name} logo`}
                            className="w-full h-full object-contain"
                          />
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            }

            return (
              <AnimateOnView
                key={item.id}
                once
                y={40}
                delay={index * 0.1}
                className={`relative z-10 
                  ${index < 2 ? 'lg:col-span-1 sm:col-span-2 col-span-1' : 'lg:col-span-1 sm:col-span-3 col-span-1'}
                  `}
              >
                <FeatureCard icon={item.icon} title={item.title} description={item.description} />
              </AnimateOnView>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Features;