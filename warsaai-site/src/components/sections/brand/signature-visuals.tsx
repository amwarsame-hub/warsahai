import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { Download } from "lucide-react";

interface SignatureVisual {
  title: string;
  description: string;
  src: string;
  file: string;
}

const visuals: SignatureVisual[] = [
  {
    title: "Operations Control Centre",
    description: "Every monitored workflow in one view, with exceptions raised the moment they happen.",
    src: "/images/brand/operations-control-centre.svg",
    file: "warsaai-operations-control-centre.svg",
  },
  {
    title: "Workflow Blueprint",
    description: "How a single automated action moves from trigger to audit, with the feedback loop that improves it.",
    src: "/images/brand/workflow-blueprint.svg",
    file: "warsaai-workflow-blueprint.svg",
  },
  {
    title: "Governance Dashboard",
    description: "Permissions, approvals, audit logging and ownership, shown as the four pillars around a governed agent.",
    src: "/images/brand/governance-dashboard.svg",
    file: "warsaai-governance-dashboard.svg",
  },
  {
    title: "AI Orchestration",
    description: "One governed lifecycle coordinating agents across email, onboarding, knowledge, monitoring, compliance and finance.",
    src: "/images/brand/ai-orchestration.svg",
    file: "warsaai-ai-orchestration.svg",
  },
];

/** Downloadable signature visuals, built in the same hand-authored SVG style as the named frameworks. */
const SignatureVisuals = () => (
  <section className="md:py-20 xl:py-28 py-12 bg-muted/30">
    <Container className="space-y-10">
      <SectionHeading
        eyebrow="Signature visuals"
        title="Graphics built for this brand"
        description="Four reusable diagrams, drawn in the same style as the Automation Readiness Model, free to use in decks and proposals."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {visuals.map(({ title, description, src, file }, index) => (
          <AnimateOnView key={title} once blur delay={index * 0.1}>
            <div className="rounded-2xl border border-border overflow-hidden bg-background">
              <img src={src} alt={title} className="w-full aspect-[12/7] object-cover" loading="lazy" />
              <div className="p-6 space-y-3">
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{description}</p>
                <Button variant="outline" size="sm" asChild>
                  <a href={src} download={file}>
                    <Download className="size-4" aria-hidden="true" />
                    Download
                  </a>
                </Button>
              </div>
            </div>
          </AnimateOnView>
        ))}
      </div>
    </Container>
  </section>
);

export default SignatureVisuals;
