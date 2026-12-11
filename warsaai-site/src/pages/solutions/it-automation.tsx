import Layout from "@/components/layout";
import SolutionDetail from "@/components/sections/solutions/solution-detail";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const ItAutomationPage = () => {
  const description =
    "An AI agent that triages service desk tickets, handles routine access requests, and tracks assets and licence renewals before they lapse.";

  return (
    <>
      <SEO
        title={`IT Automation Agent | ${appConfig.name}`}
        description={description}
        canonicalUrl="/solutions/it-automation"
      />
      <Layout>
        <SolutionDetail id="it-automation" />
      </Layout>
    </>
  );
};

export default ItAutomationPage;
