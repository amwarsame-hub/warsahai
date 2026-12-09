import Container from "@/components/container";
import SectionHeading from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { appConfig } from "@/utils/app-config";
import { ArrowRight } from "lucide-react";
import { useId, useState } from "react";
import { Link } from "react-router-dom";

/** Planning assumptions, shown to the visitor next to the result. */
const WORKING_WEEKS = 46;
const AUTOMATABLE_SHARE = 0.4;

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });

const toNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

const RoiCalculator = () => {
  const id = useId();
  const [staff, setStaff] = useState("10");
  const [hours, setHours] = useState("8");
  const [rate, setRate] = useState("30");

  const hoursPerYear = toNumber(staff) * Math.min(toNumber(hours), 60) * WORKING_WEEKS;
  const hoursSaved = hoursPerYear * AUTOMATABLE_SHARE;
  const savings = hoursSaved * toNumber(rate);

  const fields = [
    { key: "staff", label: "Staff doing repetitive work", suffix: "people", value: staff, set: setStaff, max: 10000 },
    { key: "hours", label: "Hours each spends on it per week", suffix: "hours", value: hours, set: setHours, max: 60 },
    { key: "rate", label: "Average hourly cost (salary + overheads)", suffix: "£ / hour", value: rate, set: setRate, max: 1000 },
  ];

  return (
    <section className="md:py-20 xl:py-28 py-12 scroll-mt-24" id="roi">
      <Container className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="ROI calculator"
          title="Estimate what manual work is costing you"
          description="Put in your own numbers. The calculation runs in your browser and nothing is sent anywhere."
        />

        <AnimateOnView once y={30}>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-5 rounded-2xl border border-border bg-card p-5 md:p-8">
              {fields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={`${id}-${field.key}`} className="text-foreground">
                    {field.label}
                  </Label>
                  <div className="flex items-center gap-3">
                    <Input
                      id={`${id}-${field.key}`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={field.max}
                      value={field.value}
                      onChange={(event) => field.set(event.target.value)}
                      className="bg-card border-muted focus:border-primary"
                    />
                    <span className="w-20 shrink-0 text-sm text-muted-foreground">{field.suffix}</span>
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground">
                Assumes {WORKING_WEEKS} working weeks a year and that agents take on about{" "}
                {AUTOMATABLE_SHARE * 100}% of the repetitive work. Your audit gives a figure for your actual processes.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-black p-6 text-white md:p-8" aria-live="polite">
              <dl className="space-y-6">
                <div>
                  <dt className="text-sm uppercase tracking-wide text-muted">Repetitive work today</dt>
                  <dd className="mt-1 font-heading text-3xl font-semibold">{num.format(hoursPerYear)} hours a year</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-wide text-muted">Hours that could be handed to agents</dt>
                  <dd className="mt-1 font-heading text-3xl font-semibold">{num.format(hoursSaved)} hours a year</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-wide text-muted">Estimated annual saving</dt>
                  <dd className="mt-1 font-heading text-5xl font-semibold text-brand-sky">{gbp.format(savings)}</dd>
                </div>
              </dl>
              <Button asChild className="self-start">
                <Link to="/contact">
                  {appConfig.cta.primary}
                  <ArrowRight className="ml-1 size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default RoiCalculator;
