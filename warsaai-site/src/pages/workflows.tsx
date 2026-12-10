import Layout from "@/components/layout";
import FounderInsight from "@/components/sections/shared/founder-insight";
import PageHero from "@/components/sections/shared/page-hero";
import GovernedLifecycle from "@/components/sections/solutions/governed-lifecycle";
import AutomationPipeline from "@/components/sections/workflows/automation-pipeline";
import DashboardPreview from "@/components/sections/workflows/dashboard-preview";
import WorkflowHub from "@/components/sections/workflows/hub";
import Platforms from "@/components/sections/workflows/platforms";
import SEO from "@/components/seo";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { founderInsights } from "@/data/founder-insights";
import { appConfig } from "@/utils/app-config";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Workflows = () => {
  const description =
    "Design once, run reliably. Connect every department to Claude AI — schedule automations, trigger actions, and let AI handle the repetitive work across your organisation.";

  return (
    <>
      <SEO title={`Reusable AI Workflows | ${appConfig.name}`} description={description} canonicalUrl="/workflows" />
      <Layout>
        <PageHero
          badges={["Claude AI · Workflow Automation", "Build once, run reliably"]}
          title="Build Reusable Workflows"
          subtitle={description}
        >
          <AnimateOnView delay={0.4}>
            <Button asChild>
              <Link to="/contact">
                Book an AI Audit
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </AnimateOnView>
          <AnimateOnView delay={0.5}>
            <Button variant="outline" asChild className="border-white/25 text-white hover:bg-white/10">
              <Link to="/workflows#pipeline">See the Pipeline</Link>
            </Button>
          </AnimateOnView>
        </PageHero>
        <AutomationPipeline />
        <FounderInsight quote={founderInsights.workflows} />
        <WorkflowHub />
        <Platforms />
        <GovernedLifecycle />
        <DashboardPreview />
      </Layout>
    </>
  );
};

export default Workflows;
