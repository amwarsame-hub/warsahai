import Layout from "@/components/layout";
import SolutionDetail from "@/components/sections/solutions/solution-detail";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const FinanceAutomationPage = () => {
  const description =
    "An AI agent that reconciles transactions against statements, flags variances for review, and prepares recurring finance reports on schedule.";

  return (
    <>
      <SEO
        title={`Finance Automation Agent | ${appConfig.name}`}
        description={description}
        canonicalUrl="/solutions/finance-automation"
      />
      <Layout>
        <SolutionDetail id="finance-automation" />
      </Layout>
    </>
  );
};

export default FinanceAutomationPage;
