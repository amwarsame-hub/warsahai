import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import WorkflowDiagram from "@/components/sections/solutions/workflow-diagram";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { exampleAutomations } from "@/data/solutions";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

interface ExampleAutomationsProps {
  /** Show a link to the full Solutions page (used on the homepage). */
  showMoreLink?: boolean;
  /** "table" collapses the agents into a compact comparison table (homepage, WIT-13 item 4). */
  variant?: "cards" | "table";
}

const ExampleAutomations = ({ showMoreLink = false, variant = "cards" }: ExampleAutomationsProps) => {
  return (
    <section className="bg-brand-light md:py-20 xl:py-28 py-12 scroll-mt-24" id="examples">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Example automations"
          title="What we actually build"
          description={`${exampleAutomations.length} agents we deploy most often. Each one runs inside the tools your team already uses and writes every step to an audit log.`}
          action={
            showMoreLink ? (
              <Button asChild variant="outline">
                <Link to="/solutions">
                  All solutions
                  <ArrowRight className="ml-1 size-4" aria-hidden="true" />
                </Link>
              </Button>
            ) : undefined
          }
        />

        {variant === "table" ? (
          <AnimateOnView once y={20}>
            <div className="overflow-x-auto rounded-lg border border-border bg-card">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <caption className="sr-only">Comparison of the agents we build</caption>
                <thead className="bg-secondary text-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Agent</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Best for</th>
                    <th scope="col" className="px-4 py-3 font-semibold">What it does</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Connects to</th>
                  </tr>
                </thead>
                <tbody>
                  {exampleAutomations.map(({ id, icon: Icon, title, audience, does, tools }) => (
                    <tr key={id} id={id} className="scroll-mt-28 border-t border-border align-top">
                      <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                        <Link to={`/solutions/${id}`} className="inline-flex items-center gap-2 hover:text-primary hover:underline">
                          <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                          {title}
                        </Link>
                      </th>
                      <td className="px-4 py-3 text-muted-foreground">{audience}</td>
                      <td className="px-4 py-3 text-foreground">{does.join(" · ")}</td>
                      <td className="px-4 py-3 text-muted-foreground">{tools.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateOnView>
        ) : (
        <ul className="grid list-none gap-6 p-0">
          {exampleAutomations.map(({ id, icon: Icon, title, audience, does, flow, tools }, index) => (
            <li key={id} id={id} className="scroll-mt-28">
              <AnimateOnView once y={30} delay={index * 0.05} className="h-full">
                <Card className="h-full rounded-2xl">
                  <CardContent className="grid h-full gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-8">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-start gap-4">
                        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-frost text-primary">
                          <Icon className="size-6" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">
                            <Link to={`/solutions/${id}`} className="hover:text-primary">
                              {title}
                            </Link>
                          </h3>
                          <p className="text-sm text-muted-foreground">{audience}</p>
                        </div>
                      </div>

                      <ul className="grid gap-2 text-sm text-foreground">
                        {does.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Connects to:</span> {tools.join(" · ")}
                      </p>

                      <Link
                        to={`/solutions/${id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        Read the full page
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="rounded-xl bg-secondary/60 p-3 md:p-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">How it flows</p>
                      <WorkflowDiagram steps={flow} />
                    </div>
                  </CardContent>
                </Card>
              </AnimateOnView>
            </li>
          ))}
        </ul>
        )}
      </Container>
    </section>
  );
};

export default ExampleAutomations;
