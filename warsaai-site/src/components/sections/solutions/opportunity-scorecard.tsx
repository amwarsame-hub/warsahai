import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { cn } from "@/lib/utils";
import { readinessLevelFor, readinessLevels } from "@/data/solutions";
import { appConfig } from "@/utils/app-config";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

/** Each answer scores 0–3; the total (0–12) maps to Low / Medium / High. */
const questions: { id: string; label: string; options: string[] }[] = [
  { id: "team", label: "How big is your team?", options: ["1–5", "6–20", "21–100", "100+"] },
  { id: "email", label: "How many emails or requests does your team handle a day?", options: ["Under 20", "20–100", "100–500", "500+"] },
  {
    id: "manual",
    label: "How many processes rely on copy-paste, spreadsheets or chasing people?",
    options: ["None really", "1–2", "3–5", "More than 5"],
  },
  {
    id: "bottleneck",
    label: "How often does work stall waiting on a person or a manual step?",
    options: ["Rarely", "Monthly", "Weekly", "Every day"],
  },
];

/** Diagnostic findings, written as a consultant would summarise them after a first call (WIT-13 item 5). */
const results = {
  Low: "Finding: limited repetitive volume today. Recommendation: start with one contained assistant (inbox or knowledge) and review payback before a wider programme.",
  Medium: "Finding: several processes fit automation. Recommendation: map the two highest-volume workflows in the audit and pilot one governed agent against a measured baseline.",
  High: "Finding: high repetitive volume and recurring bottlenecks. Recommendation: a phased programme, starting with the workflow that stalls most often, with approvals and audit logging set before go-live.",
} as const;

const levelFor = (score: number): keyof typeof results => (score >= 8 ? "High" : score >= 4 ? "Medium" : "Low");

const OpportunityScorecard = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answered = Object.keys(answers).length;
  const complete = answered === questions.length;
  const score = Object.values(answers).reduce((sum, value) => sum + value, 0);
  const level = levelFor(score);
  const readinessLevel = readinessLevels[readinessLevelFor(score) - 1];

  return (
    <section className="bg-brand-light md:py-20 xl:py-28 py-12 scroll-mt-24" id="scorecard">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          title="Automation diagnostic"
          description="The four questions we open every AI Audit with. Answer them to see our likely finding and recommended starting point; we test it against your real workflows on the call. Your answers stay in your browser: nothing is sent or stored."
        />

        <AnimateOnView once y={30}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="space-y-6 rounded-2xl border border-border bg-card p-5 md:p-8">
              {questions.map((question, qIndex) => (
                <fieldset key={question.id}>
                  <legend className="mb-3 font-semibold text-foreground">
                    {qIndex + 1}. {question.label}
                  </legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {question.options.map((option, value) => {
                      const selected = answers[question.id] === value;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: value }))}
                          className={cn(
                            "rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            selected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-card text-foreground hover:border-primary/50",
                          )}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div
              className="flex flex-col justify-between gap-6 rounded-2xl bg-black p-6 text-white md:p-8"
              aria-live="polite"
            >
              {complete ? (
                <div>
                  <p className="text-sm uppercase tracking-wide text-muted">Diagnostic finding: automation potential</p>
                  <p
                    className={cn(
                      "mt-2 font-heading text-5xl font-semibold",
                      level === "High" ? "text-brand-sky" : "text-white",
                    )}
                  >
                    {level}
                  </p>
                  <p className="mt-4 text-muted">{results[level]}</p>
                  <p className="mt-4 text-sm text-muted">
                    That puts you around{" "}
                    <Link to="/solutions#readiness-model" className="font-medium text-white underline hover:no-underline">
                      Level {readinessLevelFor(score)}: {readinessLevel.title}
                    </Link>{" "}
                    on our Automation Readiness Model.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-sm uppercase tracking-wide text-muted">Diagnostic</p>
                  <p className="mt-2 font-heading text-3xl font-semibold">
                    {answered} of {questions.length} answered
                  </p>
                  <p className="mt-4 text-muted">Answer all four questions to see the finding and our recommended starting point.</p>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild>
                  <Link to="/contact">
                    {appConfig.cta.primary}
                    <ArrowRight className="ml-1 size-4" aria-hidden="true" />
                  </Link>
                </Button>
                {answered > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="border-white/25 text-white hover:bg-white/10"
                    onClick={() => setAnswers({})}
                  >
                    <RotateCcw className="mr-1 size-4" aria-hidden="true" />
                    Start again
                  </Button>
                )}
              </div>
            </div>
          </div>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default OpportunityScorecard;
