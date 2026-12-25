import Container from "@/components/container";
import { appConfig } from "@/utils/app-config";

/**
 * Full-width credibility band directly under the hero (WIT-13 item 2): proof
 * before features. Copy lives in app-config.
 */
const CredibilityBand = () => {
  const { statement, firms } = appConfig.credibility;
  return (
    <section aria-label="Founder background" className="border-y border-white/10 bg-black py-6 md:py-8">
      <Container>
        <p className="flex flex-col items-center gap-2 text-center md:flex-row md:justify-center md:gap-4">
          <span className="text-base text-muted">{statement}</span>
          <span className="text-base font-semibold tracking-wide text-white">{firms.join(" · ")}</span>
        </p>
      </Container>
    </section>
  );
};

export default CredibilityBand;
