import Layout from "@/components/layout";
import CEOProfile from "@/components/sections/company/ceo-profile";
import FounderStory from "@/components/sections/company/founder-story";
import GlobalLocations from "@/components/sections/company/global-locations";
import CompanyHero from "@/components/sections/company/hero";
import HeroImage from "@/components/sections/company/hero-image";
import Investors from "@/components/sections/company/investors";
import Mission from "@/components/sections/company/mission";
import FounderInsight from "@/components/sections/shared/founder-insight";
import TeamOverview from "@/components/sections/company/team-overview";
import TeamProfiles from "@/components/sections/company/team-profiles";
import Vision from "@/components/sections/company/vision";
import SEO from "@/components/seo";
import { founderInsights } from "@/data/founder-insights";
import { appConfig } from "@/utils/app-config";
import { lazy, Suspense } from "react";
const Operations = lazy(() => import("@/components/sections/company/operations"));

const CompanyPage = () => {

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": `About | ${appConfig.name}`,
        "description": `${appConfig.description}`,
        "url": `${appConfig.url}/company`
    };

    return (
        <>
            <SEO
                title={`Company | ${appConfig.name}`}
                description={`${appConfig.description}`}
                canonicalUrl="/company"
                ogType="website"
                jsonLd={jsonLd}
            />
            <Layout>
                <CompanyHero />
                <HeroImage />
                <Suspense fallback={null}>
                    <Operations />
                </Suspense>
                <Suspense fallback={null}>
                    <Vision />
                </Suspense>
                <Suspense fallback={null}>
                    <Mission />
                </Suspense>
                <Suspense fallback={null}>
                    <Investors />
                </Suspense>
                <Suspense fallback={null}>
                    <TeamOverview />
                </Suspense>
                <Suspense fallback={null}>
                </Suspense>
                <Suspense fallback={null}>
                    <CEOProfile />
                </Suspense>
                <FounderStory />
                <FounderInsight quote={founderInsights.company} />
                <Suspense fallback={null}>
                    <TeamProfiles />
                </Suspense>
                <Suspense fallback={null}>
                    <GlobalLocations />
                </Suspense>
            </Layout>
        </>
    )
}

export default CompanyPage;
