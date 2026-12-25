import Layout from "@/components/layout";
import Features from "@/components/sections/home/features";
import Hero from "@/components/sections/home/hero";
import CredibilityBand from "@/components/sections/home/credibility-band";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";
import { founderGeneralInsight } from "@/data/solutions";
import { lazy, Suspense, useRef } from "react";

// Lazy load below-the-fold components for code splitting
// Pillars, founder profile (still on /company), core features, mobile app, business tabs,
// security, next steps and how-we-build were removed from home on 2026-12-09: they repeated
// the outcome-led sections above. Their component files are kept for reuse.
// WIT-13 (2026-12-25): the scorecard, reworked as an automation diagnostic, now lives on /solutions only.
const Blog = lazy(() => import("@/components/sections/home/blog"));
const Explore = lazy(() => import("@/components/sections/home/explore"));
const Integrations = lazy(() => import("@/components/sections/home/integrations"));
const StartBuilding = lazy(() => import("@/components/sections/home/start-building"));
const Problems = lazy(() => import("@/components/sections/solutions/problems"));
const Outcomes = lazy(() => import("@/components/sections/solutions/outcomes"));
const ExampleAutomations = lazy(() => import("@/components/sections/solutions/example-automations"));
const WhyWarsaAi = lazy(() => import("@/components/sections/solutions/why-warsaai"));
const Framework = lazy(() => import("@/components/sections/solutions/framework"));
const FounderInsight = lazy(() => import("@/components/sections/shared/founder-insight"));

const Home = () => {
  const heroRef = useRef<HTMLElement>(null);
  const metaTitle = `${appConfig.name} | ${appConfig.hero.title.replace(/\.$/, "")}`;
  const metaDescription = `${appConfig.name} helps businesses automate repetitive work across operations, support, finance and compliance using governed AI workflows.`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": appConfig.name,
    "description": appConfig.description,
    "url": appConfig.url,
    "logo": `${appConfig.url}${appConfig.logo}`,
    "image": appConfig.ogImage,
    "areaServed": "Worldwide",
    "serviceType": "AI Strategy and Implementation",
    "knowsAbout": [
      "AI Strategy & Auditing",
      "Custom AI Implementation",
      "Optimisation & Scaling",
      "Social Media Campaign & Automation",
      "Claude AI Training"
    ]
  };

  return (
    <>
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonicalUrl="/"
        ogType="website"
        jsonLd={jsonLd}
      />
      <Layout>
        <Hero heroRef={heroRef} />
        <CredibilityBand />
        <Features heroRef={heroRef} />
        {/* Outcome-led story: problem → result → what we build → why us → method → integrations → self-assessment. */}
        <Suspense fallback={null}>
          <Problems />
          <FounderInsight quote={founderGeneralInsight} />
          <Outcomes />
          <ExampleAutomations showMoreLink variant="table" />
          <WhyWarsaAi />
          <Framework />
          <Integrations />
        </Suspense>
        <Suspense fallback={null}>
          <Explore />
        </Suspense>
        <Suspense fallback={null}>
          <StartBuilding />
        </Suspense>
        <Suspense fallback={null}>
          <Blog />
        </Suspense>
      </Layout>
    </>
  );
};

export default Home;
