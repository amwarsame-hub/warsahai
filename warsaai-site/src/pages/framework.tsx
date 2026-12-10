import Layout from "@/components/layout";
import FrameworkDetail from "@/components/sections/solutions/framework-detail";
import PageHero from "@/components/sections/shared/page-hero";
import SEO from "@/components/seo";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { frameworkName } from "@/data/solutions";
import { appConfig } from "@/utils/app-config";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FrameworkPage = () => {
  const description =
    "Six stages we run on every engagement — Discover, Map, Automate, Govern, Monitor, Optimise — so automation is introduced safely and keeps improving after launch.";

  return (
    <>
      <SEO title={`${frameworkName} | ${appConfig.name}`} description={description} canonicalUrl="/framework" />
      <Layout>
        <PageHero badges={["Our method", "Governed by design"]} title={frameworkName} subtitle={description}>
          <AnimateOnView delay={0.4}>
            <Button asChild>
              <Link to="/contact">
                {appConfig.cta.primary}
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </Button>
          </AnimateOnView>
          <AnimateOnView delay={0.5}>
            <Button variant="outline" asChild className="border-white/25 text-white hover:bg-white/10">
              <Link to="/solutions">See it applied</Link>
            </Button>
          </AnimateOnView>
        </PageHero>
        <FrameworkDetail />
      </Layout>
    </>
  );
};

export default FrameworkPage;
