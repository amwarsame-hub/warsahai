import Layout from "@/components/layout";
import CEOProfile from "@/components/sections/company/ceo-profile";
import FounderStory from "@/components/sections/company/founder-story";
import FounderInsight from "@/components/sections/shared/founder-insight";
import PageHero from "@/components/sections/shared/page-hero";
import SEO from "@/components/seo";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { founder } from "@/data/founder";
import { founderGeneralInsight } from "@/data/solutions";
import { appConfig } from "@/utils/app-config";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FounderPage = () => {
  const description =
    "Nearly 20 years in front-office electronic trading at Goldman Sachs, BNP Paribas and Rothesay, now applied to governed AI automation. Meet WarsaAi's founder, Ahmed Warsame.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${founder.name} | ${appConfig.name}`,
    description,
    url: `${appConfig.url}/founder`,
  };

  return (
    <>
      <SEO title={`${founder.name} — Founder & CEO | ${appConfig.name}`} description={description} canonicalUrl="/founder" jsonLd={jsonLd} />
      <Layout>
        <PageHero badges={[founder.role, "20 years in trading infrastructure"]} title={founder.name} subtitle={founder.tagline}>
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
              <Link to="/company">About WarsaAi</Link>
            </Button>
          </AnimateOnView>
        </PageHero>
        <CEOProfile />
        <FounderStory />
        <FounderInsight quote={founderGeneralInsight} />
      </Layout>
    </>
  );
};

export default FounderPage;
