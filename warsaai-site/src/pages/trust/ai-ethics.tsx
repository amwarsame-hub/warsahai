import Container from "@/components/container";
import Layout from "@/components/layout";
import AiEthicsContent from "@/components/sections/trust/ai-ethics-content";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const AiEthicsPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `AI Ethics | ${appConfig.name}`,
    description: `${appConfig.description}`,
    url: `${appConfig.url}/ai-ethics`,
  };

  return (
    <>
      <SEO
        title={`AI Ethics | ${appConfig.name}`}
        description="The principles behind every WarsaAi agent: human accountability, no silent autonomy, and transparency about what an agent is doing."
        canonicalUrl="/ai-ethics"
        ogType="website"
        jsonLd={jsonLd}
      />
      <Layout>
        <LegalHero
          title="AI Ethics"
          description="Why a person stays accountable for every decision an agent makes on your behalf."
        />
        <section>
          <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
            <article className="max-w-[1030px] prose prose-lg">
              <AiEthicsContent />
            </article>
          </Container>
        </section>
      </Layout>
    </>
  );
};

export default AiEthicsPage;
