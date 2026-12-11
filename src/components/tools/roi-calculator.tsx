"use client";

import * as React from "react";
import Link from "next/link";
import { roiDefaults } from "@/data/pricing";
import { formatCompactNumber, formatCurrency } from "@/lib/utils";
import { Slider } from "@/components/ui/interactive";
import { Button } from "@/components/ui/button";

export function RoiCalculator() {
  const [weeklyManualHours, setWeeklyManualHours] = React.useState(
    roiDefaults.weeklyManualHours
  );
  const [hourlyRate, setHourlyRate] = React.useState(
    roiDefaults.blendedHourlyRate
  );
  const [automationPercent, setAutomationPercent] = React.useState(
    roiDefaults.automationCoveragePercent
  );
  const [monthlyLeads, setMonthlyLeads] = React.useState(
    roiDefaults.monthlyInboundLeads
  );
  const [avgDealValue, setAvgDealValue] = React.useState(
    roiDefaults.averageDealValue
  );
  const [citationLiftPercent, setCitationLiftPercent] = React.useState(
    roiDefaults.aiCitationLeadLiftPercent
  );

  const weeklyHoursSaved = Math.round(
    weeklyManualHours * (automationPercent / 100)
  );
  const quarterlyHoursSaved = weeklyHoursSaved * 13;
  const annualLaborValue = weeklyHoursSaved * 50 * hourlyRate;

  const extraMonthlyLeads = monthlyLeads * (citationLiftPercent / 100);
  const annualIncrementalRevenue = Math.round(
    extraMonthlyLeads * 12 * (roiDefaults.closeRatePercent / 100) * avgDealValue
  );

  const totalAnnualImpact = annualLaborValue + annualIncrementalRevenue;
  const paybackWeeks =
    weeklyHoursSaved * hourlyRate > 0
      ? Math.max(
          2,
          Math.round(
            (roiDefaults.pilotInvestment /
              (weeklyHoursSaved * hourlyRate + annualIncrementalRevenue / 50)) *
              10
          ) / 10
        )
      : 12;

  return (
    <div className="paper-card-oat p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 flex flex-col gap-7">
          <div className="flex flex-col gap-2">
            <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
              ChatGPT Automation &amp; GEO Pipeline Estimator
            </h2>
            <p className="type-body text-[var(--muted)] max-w-[54ch]">
              Adjust weekly manual queue hours and inbound pipeline assumptions to model recovered capacity and incremental AI-search revenue against a standard ${formatCompactNumber(roiDefaults.pilotInvestment)} US pilot.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Weekly manual hours
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {weeklyManualHours} hrs
                </span>
              </div>
              <Slider
                value={[weeklyManualHours]}
                min={10}
                max={200}
                step={5}
                onValueChange={([v]) => setWeeklyManualHours(v)}
                aria-label="Weekly manual queue hours"
              />
              <span className="type-small text-[var(--muted)]">
                Support triage, RFP drafting, research, intake
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Blended US staff rate
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {formatCurrency(hourlyRate)}/hr
                </span>
              </div>
              <Slider
                value={[hourlyRate]}
                min={35}
                max={250}
                step={5}
                onValueChange={([v]) => setHourlyRate(v)}
                aria-label="Blended US staff hourly rate"
              />
              <span className="type-small text-[var(--muted)]">
                Fully loaded hourly cost across ops or analysts
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Safe HITL automation
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {automationPercent}%
                </span>
              </div>
              <Slider
                value={[automationPercent]}
                min={20}
                max={80}
                step={5}
                onValueChange={([v]) => setAutomationPercent(v)}
                aria-label="Safe human-in-the-loop automation share"
              />
              <span className="type-small text-[var(--muted)]">
                Conservative share handled by bounded OpenAI agents
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Monthly qualified leads
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {formatCompactNumber(monthlyLeads)}
                </span>
              </div>
              <Slider
                value={[monthlyLeads]}
                min={20}
                max={1000}
                step={10}
                onValueChange={([v]) => setMonthlyLeads(v)}
                aria-label="Monthly qualified leads"
              />
              <span className="type-small text-[var(--muted)]">
                Current monthly inbound demo or checkout inquiries
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Average contract / LTV
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {formatCurrency(avgDealValue)}
                </span>
              </div>
              <Slider
                value={[avgDealValue]}
                min={500}
                max={75000}
                step={500}
                onValueChange={([v]) => setAvgDealValue(v)}
                aria-label="Average contract value"
              />
              <span className="type-small text-[var(--muted)]">
                Closed-won first-year ACV or customer LTV
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Target GEO citation lift
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  +{citationLiftPercent}%
                </span>
              </div>
              <Slider
                value={[citationLiftPercent]}
                min={5}
                max={50}
                step={1}
                onValueChange={([v]) => setCitationLiftPercent(v)}
                aria-label="Target GEO citation lead lift percentage"
              />
              <span className="type-small text-[var(--muted)]">
                Assumes {roiDefaults.closeRatePercent}% baseline lead-to-close rate
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 paper-card p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-6">
            <span className="type-small font-medium text-[var(--muted)]">
              Modeled 12-month combined impact
            </span>

            <div>
              <p className="font-[family-name:var(--font-editorial-serif)] text-[clamp(2.5rem,4.2vw,3.75rem)] leading-none tabular-nums text-[var(--color-slate-dark)]">
                {formatCurrency(totalAnnualImpact)}
              </p>
              <p className="type-small text-[var(--muted)] mt-2">
                Estimated payback on a {formatCurrency(roiDefaults.pilotInvestment)} pilot:{" "}
                <strong className="text-[var(--color-slate-dark)] font-semibold tabular-nums">
                  ~{paybackWeeks} weeks
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[14px] bg-[var(--color-ivory-medium)] p-4 flex flex-col gap-1">
                <span className="type-small text-[var(--muted)]">
                  Quarterly hours saved
                </span>
                <span className="type-subheading-sans tabular-nums text-[var(--color-slate-dark)]">
                  {formatCompactNumber(quarterlyHoursSaved)} hrs
                </span>
              </div>
              <div className="rounded-[14px] bg-[var(--color-ivory-medium)] p-4 flex flex-col gap-1">
                <span className="type-small text-[var(--muted)]">
                  Annual labor value
                </span>
                <span className="type-subheading-sans tabular-nums text-[var(--color-slate-dark)]">
                  {formatCurrency(annualLaborValue)}
                </span>
              </div>
              <div className="col-span-2 rounded-[14px] bg-[var(--color-manilla)] p-4 flex flex-col gap-1">
                <span className="type-small text-[var(--color-slate-dark)]">
                  Modeled annual GEO pipeline revenue ({Math.round(extraMonthlyLeads)} extra leads/mo)
                </span>
                <span className="type-subheading-sans tabular-nums text-[var(--color-slate-dark)]">
                  {formatCurrency(annualIncrementalRevenue)}
                </span>
              </div>
            </div>

            <p className="type-small text-[var(--muted)]">
              Planning estimate only, not a revenue guarantee. Request a 10-day audit for verified domain baselines.
            </p>
          </div>

          <Button asChild variant="default" size="lg" className="w-full">
            <Link href="/contact?plan=enterprise">
              Review this model with an engineer
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
