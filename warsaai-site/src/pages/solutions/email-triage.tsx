import Layout from "@/components/layout";
import SolutionDetail from "@/components/sections/solutions/solution-detail";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const EmailTriagePage = () => {
  const description =
    "An AI agent that reads, categorises and drafts replies to every message in a shared inbox, with a full audit log.";

  return (
    <>
      <SEO
        title={`AI Email Triage Agent | ${appConfig.name}`}
        description={description}
        canonicalUrl="/solutions/email-triage"
      />
      <Layout>
        <SolutionDetail id="email-triage" />
      </Layout>
    </>
  );
};

export default EmailTriagePage;
