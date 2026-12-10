import Layout from "@/components/layout";
import PageHero from "@/components/sections/shared/page-hero";
import FounderInsight from "@/components/sections/shared/founder-insight";
import ExampleAutomations from "@/components/sections/solutions/example-automations";
import Framework from "@/components/sections/solutions/framework";
import GovernedLifecycle from "@/components/sections/solutions/governed-lifecycle";
import IntegrationMap from "@/components/sections/solutions/integration-map";
import OpportunityScorecard from "@/components/sections/solutions/opportunity-scorecard";
import Outcomes from "@/components/sections/solutions/outcomes";
import Problems from "@/components/sections/solutions/problems";
import ReadinessModel from "@/components/sections/solutions/readiness-model";
import RoiCalculator from "@/components/sections/solutions/roi-calculator";
import WhyWarsaAi from "@/components/sections/solutions/why-warsaai";
import SEO from "@/components/seo";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { appConfig } from "@/utils/app-config";
import { founderGeneralInsight } from "@/data/solutions";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Solutions = () => {
  const description =
    "AI agents for email triage, client onboarding, internal knowledge, operations monitoring and compliance workflows. Built into Microsoft 365, your CRM and ERP, with governance and a full audit trail.";

  return (
    <>
      <SEO title={`AI Automation Solutions | ${appConfig.name}`} description={description} canonicalUrl="/solutions" />
      <Layout>
        <PageHero
          badges={["Operations · Support · Finance · Compliance", "Governed AI workflows"]}
          title="AI agents for the work that slows your team down"
          subtitle={description}
        >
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
              <Link to="/solutions#roi">Calculate your ROI</Link>
            </Button>
          </AnimateOnView>
        </PageHero>
        <Problems />
        <FounderInsight quote={founderGeneralInsight} />
        <ExampleAutomations />
        <IntegrationMap />
        <Outcomes />
        <Framework />
        <GovernedLifecycle />
        <WhyWarsaAi />
        <RoiCalculator />
        <OpportunityScorecard />
        <ReadinessModel />
      </Layout>
    </>
  );
};

export default Solutions;
