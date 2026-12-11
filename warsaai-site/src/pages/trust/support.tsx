import Container from "@/components/container";
import Layout from "@/components/layout";
import SupportContent from "@/components/sections/trust/support-content";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const SupportProcessPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Support Process | ${appConfig.name}`,
    description: `${appConfig.description}`,
    url: `${appConfig.url}/support`,
  };

  return (
    <>
      <SEO
        title={`Support Process | ${appConfig.name}`}
        description="How WarsaAi monitors agents after go-live, resolves issues, and uses audit data to keep improving the workflow."
        canonicalUrl="/support"
        ogType="website"
        jsonLd={jsonLd}
      />
      <Layout>
        <LegalHero
          title="Support Process"
          description="How every agent is monitored, supported, and improved after it goes live."
        />
        <section>
          <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
            <article className="max-w-[1030px] prose prose-lg">
              <SupportContent />
            </article>
          </Container>
        </section>
      </Layout>
    </>
  );
};

export default SupportProcessPage;
