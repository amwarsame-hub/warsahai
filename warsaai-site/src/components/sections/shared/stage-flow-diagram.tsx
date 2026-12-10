import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { ArrowDown, ArrowRight, type LucideIcon } from "lucide-react";
import { Fragment } from "react";

export interface StageFlowStage {
  title: string;
  text: string;
  icon: LucideIcon;
}

interface StageFlowDiagramProps {
  stages: StageFlowStage[];
}

/**
 * Shared connected flow diagram: stages shown as a single continuous method
 * rather than unrelated cards. Used by both named frameworks (Operational
 * Continuity Framework, Governed AI Lifecycle).
 */
const StageFlowDiagram = ({ stages }: StageFlowDiagramProps) => {
  return (
    <AnimateOnView once y={30}>
      <div className="rounded-2xl border border-border bg-card p-4 md:p-8">
        <ol className="flex list-none flex-col gap-0 p-0 lg:flex-row lg:items-start">
          {stages.map(({ title, text, icon: Icon }, index) => {
            const last = index === stages.length - 1;
            return (
              <Fragment key={title}>
                <li className="flex gap-4 py-4 lg:flex-1 lg:flex-col lg:items-center lg:gap-0 lg:py-0 lg:text-center">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-primary bg-brand-frost text-primary lg:size-14">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="lg:mt-4">
                    <p className="font-heading text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold text-foreground">{title}</h3>
                    <p className="mt-1 max-w-[16rem] text-sm text-muted-foreground lg:mx-auto">{text}</p>
                  </div>
                </li>
                {!last && (
                  <li aria-hidden="true" className="flex items-center justify-center py-1 text-primary lg:mt-6 lg:py-0">
                    <ArrowDown className="size-5 lg:hidden" />
                    <ArrowRight className="hidden size-5 lg:block" />
                  </li>
                )}
              </Fragment>
            );
          })}
        </ol>
      </div>
    </AnimateOnView>
  );
};

export default StageFlowDiagram;
