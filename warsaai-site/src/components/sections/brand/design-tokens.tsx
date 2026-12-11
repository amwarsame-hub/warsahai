import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";

interface ColorToken {
  name: string;
  hex: string;
  use: string;
}

const colors: ColorToken[] = [
  { name: "Ink", hex: "#0F172A", use: "Headlines, primary text, dark sections" },
  { name: "Slate", hex: "#1E293B", use: "Secondary dark surfaces" },
  { name: "Cobalt", hex: "#2563EB", use: "Primary brand colour — links, CTAs, diagrams" },
  { name: "Cobalt Glow", hex: "#60A5FA", use: "Hover states, highlights" },
  { name: "Steel", hex: "#64748B", use: "Body copy on light backgrounds" },
  { name: "Light", hex: "#F8FAFC", use: "Page background" },
  { name: "Mist", hex: "#E2E8F0", use: "Borders, dividers" },
  { name: "Frost", hex: "#F1F5F9", use: "Card and panel fills" },
];

/** Reference summary of the tokens already in index.css — not a new design system, just a written-down version of the existing one. */
const DesignTokens = () => (
  <section className="md:py-20 xl:py-28 py-12">
    <Container className="space-y-10">
      <SectionHeading
        eyebrow="Visual identity"
        title="Colour, type and shape"
        description="The tokens behind every WarsaAi page, written down in one place so new pages stay consistent with the ones already live."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {colors.map(({ name, hex, use }) => (
          <AnimateOnView key={name} once blur>
            <div className="rounded-2xl border border-border overflow-hidden">
              <div className="h-20" style={{ backgroundColor: hex }} />
              <div className="p-4 space-y-1">
                <p className="font-semibold text-sm">{name}</p>
                <p className="text-xs text-muted-foreground uppercase">{hex}</p>
                <p className="text-xs text-muted-foreground">{use}</p>
              </div>
            </div>
          </AnimateOnView>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <AnimateOnView once blur className="rounded-2xl border border-border p-6">
          <p className="font-semibold mb-2">Typography</p>
          <p className="text-muted-foreground text-sm">
            DM Sans across the site — headlines at 700 weight, body copy at 400–500. Falls back to Arial, sans-serif
            on systems without it, including in exported SVG diagrams.
          </p>
        </AnimateOnView>
        <AnimateOnView once blur delay={0.1} className="rounded-2xl border border-border p-6">
          <p className="font-semibold mb-2">Shape</p>
          <p className="text-muted-foreground text-sm">
            A 1.5rem base radius on cards and panels, with fully rounded pills for badges and filter buttons. Icons
            are line-based (Lucide), never filled, to keep diagrams and UI consistent.
          </p>
        </AnimateOnView>
        <AnimateOnView once blur delay={0.2} className="rounded-2xl border border-border p-6">
          <p className="font-semibold mb-2">Diagrams</p>
          <p className="text-muted-foreground text-sm">
            Named frameworks (Operational Continuity Framework™, Governed AI Lifecycle™, Automation Readiness
            Model™) share one connected-node diagram style — numbered or titled circles joined by a single line.
          </p>
        </AnimateOnView>
      </div>
    </Container>
  </section>
);

export default DesignTokens;
