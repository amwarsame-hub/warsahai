import Container from "@/components/container";
import Layout from "@/components/layout";
import DataHandlingContent from "@/components/sections/trust/data-handling-content";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const DataHandlingPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Data Handling | ${appConfig.name}`,
    description: `${appConfig.description}`,
    url: `${appConfig.url}/data-handling`,
  };

  return (
    <>
      <SEO
        title={`Data Handling | ${appConfig.name}`}
        description="What data a WarsaAi agent touches, how it's encrypted and stored, which third parties are involved, and your rights over it."
        canonicalUrl="/data-handling"
        ogType="website"
        jsonLd={jsonLd}
      />
      <Layout>
        <LegalHero
          title="Data Handling"
          description="What an agent touches, how it's protected, and who else is involved."
        />
        <section>
          <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
            <article className="max-w-[1030px] prose prose-lg">
              <DataHandlingContent />
            </article>
          </Container>
        </section>
      </Layout>
    </>
  );
};

export default DataHandlingPage;
