import Container from "@/components/container";
import Layout from "@/components/layout";
import DiscoveryContent from "@/components/sections/trust/discovery-content";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const DiscoveryPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Discovery Process | ${appConfig.name}`,
    description: `${appConfig.description}`,
    url: `${appConfig.url}/discovery`,
  };

  return (
    <>
      <SEO
        title={`Discovery Process | ${appConfig.name}`}
        description="How WarsaAi scopes an engagement: finding the processes worth automating and mapping how the work really runs today."
        canonicalUrl="/discovery"
        ogType="website"
        jsonLd={jsonLd}
      />
      <Layout>
        <LegalHero
          title="Discovery Process"
          description="How we find the processes worth automating, before a single agent gets built."
        />
        <section>
          <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
            <article className="max-w-[1030px] prose prose-lg">
              <DiscoveryContent />
            </article>
          </Container>
        </section>
      </Layout>
    </>
  );
};

export default DiscoveryPage;
