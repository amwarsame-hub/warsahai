import Layout from "@/components/layout";
import SolutionDetail from "@/components/sections/solutions/solution-detail";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const KnowledgeAssistantPage = () => {
  const description =
    "An AI agent that searches your internal documentation and answers staff questions instantly, with every answer cited back to its source.";

  return (
    <>
      <SEO
        title={`Knowledge Assistant | ${appConfig.name}`}
        description={description}
        canonicalUrl="/solutions/knowledge-assistant"
      />
      <Layout>
        <SolutionDetail id="knowledge-assistant" />
      </Layout>
    </>
  );
};

export default KnowledgeAssistantPage;
