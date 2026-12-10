import Layout from "@/components/layout";
import SolutionDetail from "@/components/sections/solutions/solution-detail";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const OperationsMonitoringPage = () => {
  const description =
    "An AI agent that watches key processes, raises alerts the moment something breaks, and produces a daily report your team can act on.";

  return (
    <>
      <SEO
        title={`Operations Monitoring Agent | ${appConfig.name}`}
        description={description}
        canonicalUrl="/solutions/operations-monitoring"
      />
      <Layout>
        <SolutionDetail id="operations-monitoring" />
      </Layout>
    </>
  );
};

export default OperationsMonitoringPage;
