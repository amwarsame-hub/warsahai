import Container from "@/components/container";
import Layout from "@/components/layout";
import GovernanceContent from "@/components/sections/trust/governance-content";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const GovernancePage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Governance | ${appConfig.name}`,
    description: `${appConfig.description}`,
    url: `${appConfig.url}/governance`,
  };

  return (
    <>
      <SEO
        title={`Governance | ${appConfig.name}`}
        description="How WarsaAi governs every automated agent: permissions, approval thresholds, audit logging, and the Governed AI Lifecycle."
        canonicalUrl="/governance"
        ogType="website"
        jsonLd={jsonLd}
      />
      <Layout>
        <LegalHero
          title="Governance"
          description="How permissions, approvals, and audit logging keep every agent inside agreed limits."
        />
        <section>
          <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
            <article className="max-w-[1030px] prose prose-lg">
              <GovernanceContent />
            </article>
          </Container>
        </section>
      </Layout>
    </>
  );
};

export default GovernancePage;
