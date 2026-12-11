import Container from "@/components/container";
import Layout from "@/components/layout";
import ImplementationContent from "@/components/sections/trust/implementation-content";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const ImplementationPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Implementation Process | ${appConfig.name}`,
    description: `${appConfig.description}`,
    url: `${appConfig.url}/implementation`,
  };

  return (
    <>
      <SEO
        title={`Implementation Process | ${appConfig.name}`}
        description="How WarsaAi builds, governs, and tests an agent against real cases before it ever goes live."
        canonicalUrl="/implementation"
        ogType="website"
        jsonLd={jsonLd}
      />
      <Layout>
        <LegalHero
          title="Implementation Process"
          description="How an agent gets built, governed, and tested before it ever touches a live case."
        />
        <section>
          <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
            <article className="max-w-[1030px] prose prose-lg">
              <ImplementationContent />
            </article>
          </Container>
        </section>
      </Layout>
    </>
  );
};

export default ImplementationPage;
