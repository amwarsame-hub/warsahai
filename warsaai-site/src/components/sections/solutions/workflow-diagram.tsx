import { cn } from "@/lib/utils";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";

interface WorkflowDiagramProps {
  steps: string[];
  /** Stack vertically at every width (for narrow cards). */
  vertical?: boolean;
  className?: string;
}

/**
 * A simple step-by-step flow: Email → AI Agent → Classification → Action → Audit Log.
 * The first step is the trigger and the last is always the audit record, so both get
 * a distinct style.
 */
const WorkflowDiagram = ({ steps, vertical = false, className }: WorkflowDiagramProps) => {
  return (
    <ol
      aria-label="Workflow steps"
      className={cn(
        "flex list-none flex-col items-stretch gap-1.5 p-0",
        !vertical && "md:flex-row md:items-center",
        className,
      )}
    >
      {steps.map((step, index) => {
        const first = index === 0;
        const last = index === steps.length - 1;
        return (
          <Fragment key={step}>
            <li
              className={cn(
                "rounded-lg border px-3 py-2 text-center text-sm font-medium leading-snug",
                !vertical && "md:flex-1",
                first && "border-brand-sky/40 bg-brand-frost text-foreground",
                last && "border-primary/30 bg-primary/10 text-primary",
                !first && !last && "border-border bg-card text-foreground",
              )}
            >
              {step}
            </li>
            {!last && (
              <li aria-hidden="true" className="flex justify-center text-primary">
                <ArrowDown className={cn("size-4", !vertical && "md:hidden")} />
                {!vertical && <ArrowRight className="hidden size-4 md:block" />}
              </li>
            )}
          </Fragment>
        );
      })}
    </ol>
  );
};

export default WorkflowDiagram;
