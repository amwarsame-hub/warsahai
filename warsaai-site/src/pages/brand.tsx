import Layout from "@/components/layout";
import DesignTokens from "@/components/sections/brand/design-tokens";
import SignatureVisuals from "@/components/sections/brand/signature-visuals";
import PageHero from "@/components/sections/shared/page-hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const BrandPage = () => {
  const description =
    "WarsaAi's colour, type and diagram conventions, plus four signature visuals built in the same style as the Automation Readiness Model.";

  return (
    <>
      <SEO title={`Brand Guidelines | ${appConfig.name}`} description={description} canonicalUrl="/brand" />
      <Layout>
        <PageHero
          badges={["Brand guidelines"]}
          title="Brand Guidelines & Signature Visuals"
          subtitle={description}
        />
        <DesignTokens />
        <SignatureVisuals />
      </Layout>
    </>
  );
};

export default BrandPage;
