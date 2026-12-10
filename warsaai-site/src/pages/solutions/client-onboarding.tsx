import Layout from "@/components/layout";
import SolutionDetail from "@/components/sections/solutions/solution-detail";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const ClientOnboardingPage = () => {
  const description =
    "An AI agent that tracks onboarding documents, chases gaps and escalates stalled files, so no new client waits on a missing form.";

  return (
    <>
      <SEO
        title={`Client Onboarding Agent | ${appConfig.name}`}
        description={description}
        canonicalUrl="/solutions/client-onboarding"
      />
      <Layout>
        <SolutionDetail id="client-onboarding" />
      </Layout>
    </>
  );
};

export default ClientOnboardingPage;
