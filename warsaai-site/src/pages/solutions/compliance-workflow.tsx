import Layout from "@/components/layout";
import SolutionDetail from "@/components/sections/solutions/solution-detail";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const ComplianceWorkflowPage = () => {
  const description =
    "An AI agent that tracks evidence for every control, chases outstanding sign-offs, and builds the audit file as the work happens — not after.";

  return (
    <>
      <SEO
        title={`Compliance Workflow Agent | ${appConfig.name}`}
        description={description}
        canonicalUrl="/solutions/compliance-workflow"
      />
      <Layout>
        <SolutionDetail id="compliance-workflow" />
      </Layout>
    </>
  );
};

export default ComplianceWorkflowPage;
