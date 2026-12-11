"use client";

import * as React from "react";
import Link from "next/link";
import { roiDefaults } from "@/data/pricing";
import { formatCompactNumber, formatCurrency } from "@/lib/utils";
import { Slider } from "@/components/ui/interactive";
import { Button } from "@/components/ui/button";

export function RoiCalculator() {
  const [monthlyMediaSpend, setMonthlyMediaSpend] = React.useState(
    roiDefaults.monthlyMediaSpend
  );
  const [averageCpc, setAverageCpc] = React.useState(roiDefaults.averageCpc);
  const [conversionRate, setConversionRate] = React.useState(
    roiDefaults.conversionRatePercent
  );
  const [orderOrDealValue, setOrderOrDealValue] = React.useState(
    roiDefaults.averageOrderOrDealValue
  );
  const [closeRate, setCloseRate] = React.useState(
    roiDefaults.closeRatePercent
  );
  const [agencyRetainer, setAgencyRetainer] = React.useState(
    roiDefaults.agencyRetainer
  );

  const monthlyClicks = Math.round(monthlyMediaSpend / averageCpc);
  const monthlyConversions = Math.round(
    monthlyClicks * (conversionRate / 100)
  );
  const closedCustomers = Math.max(
    1,
    Math.round(monthlyConversions * (closeRate / 100))
  );
  const monthlyRevenue = Math.round(
    monthlyClicks *
      (conversionRate / 100) *
      (closeRate / 100) *
      orderOrDealValue
  );
  const mediaRoas =
    monthlyMediaSpend > 0
      ? Math.round((monthlyRevenue / monthlyMediaSpend) * 10) / 10
      : 0;
  const totalMonthlyCost = monthlyMediaSpend + agencyRetainer;
  const blendedRoas =
    totalMonthlyCost > 0
      ? Math.round((monthlyRevenue / totalMonthlyCost) * 10) / 10
      : 0;
  const blendedCac = Math.round(totalMonthlyCost / closedCustomers);

  return (
    <div className="paper-card-oat p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 flex flex-col gap-7">
          <div className="flex flex-col gap-2">
            <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
              ChatGPT Ads ROAS &amp; Blended CAC Modeler
            </h2>
            <p className="type-body text-[var(--muted)] max-w-[54ch]">
              Model monthly direct OpenAI Ads Manager spend, realistic US vertical CPCs ($3–$25), conversion rate, and flat agency retainer economics with zero media spend markup.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Direct monthly OpenAI spend
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {formatCurrency(monthlyMediaSpend)}
                </span>
              </div>
              <Slider
                value={[monthlyMediaSpend]}
                min={3000}
                max={100000}
                step={1000}
                onValueChange={([v]) => setMonthlyMediaSpend(v)}
                aria-label="Direct monthly OpenAI Ads media spend"
              />
              <span className="type-small text-[var(--muted)]">
                Paid directly to OpenAI Ads Manager ($25/day US floor)
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Target average CPC
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  ${averageCpc.toFixed(2)}
                </span>
              </div>
              <Slider
                value={[averageCpc]}
                min={2.5}
                max={25}
                step={0.5}
                onValueChange={([v]) => setAverageCpc(v)}
                aria-label="Target average cost per click"
              />
              <span className="type-small text-[var(--muted)]">
                $3–$5 consumer baseline; $8–$25+ B2B SaaS &amp; finance
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Landing conversion rate
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {conversionRate.toFixed(1)}%
                </span>
              </div>
              <Slider
                value={[conversionRate]}
                min={2}
                max={14}
                step={0.2}
                onValueChange={([v]) => setConversionRate(v)}
                aria-label="Landing page conversion rate"
              />
              <span className="type-small text-[var(--muted)]">
                Benchmarks range 3.2%–9.8% on thread-matched pages
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Average order / deal value
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {formatCurrency(orderOrDealValue)}
                </span>
              </div>
              <Slider
                value={[orderOrDealValue]}
                min={100}
                max={25000}
                step={100}
                onValueChange={([v]) => setOrderOrDealValue(v)}
                aria-label="Average order or first-year contract value"
              />
              <span className="type-small text-[var(--muted)]">
                AOV for D2C commerce or first-year ACV for B2B
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Lead-to-customer close rate
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {closeRate}%
                </span>
              </div>
              <Slider
                value={[closeRate]}
                min={10}
                max={100}
                step={5}
                onValueChange={([v]) => setCloseRate(v)}
                aria-label="Lead to customer close rate"
              />
              <span className="type-small text-[var(--muted)]">
                Keep at 100% for direct e-commerce checkout; 15–25% B2B
              </span>
            </div>

            <div className="paper-card p-5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 type-small">
                <span className="font-medium text-[var(--color-slate-dark)]">
                  Flat monthly retainer
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                  {formatCurrency(agencyRetainer)}
                </span>
              </div>
              <Slider
                value={[agencyRetainer]}
                min={3500}
                max={12000}
                step={500}
                onValueChange={([v]) => setAgencyRetainer(v)}
                aria-label="Flat monthly agency management fee"
              />
              <span className="type-small text-[var(--muted)]">
                Flat fee ($5.5k Growth / $10.5k Scale), 0% media markup
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 paper-card p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-6">
            <span className="type-small font-medium text-[var(--muted)]">
              Modeled monthly attributed revenue
            </span>

            <div>
              <p className="font-[family-name:var(--font-editorial-serif)] text-[clamp(2.5rem,4.2vw,3.75rem)] leading-none tabular-nums text-[var(--color-slate-dark)]">
                {formatCurrency(monthlyRevenue)}
              </p>
              <p className="type-small text-[var(--muted)] mt-2">
                Media ROAS:{" "}
                <strong className="text-[var(--color-slate-dark)] font-semibold tabular-nums">
                  {mediaRoas}x
                </strong>{" "}
                · All-in ROAS (incl. retainer):{" "}
                <strong className="text-[var(--color-slate-dark)] font-semibold tabular-nums">
                  {blendedRoas}x
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[14px] bg-[var(--color-ivory-medium)] p-4 flex flex-col gap-1">
                <span className="type-small text-[var(--muted)]">
                  Qualified clicks / mo
                </span>
                <span className="type-subheading-sans tabular-nums text-[var(--color-slate-dark)]">
                  {formatCompactNumber(monthlyClicks)}
                </span>
              </div>
              <div className="rounded-[14px] bg-[var(--color-ivory-medium)] p-4 flex flex-col gap-1">
                <span className="type-small text-[var(--muted)]">
                  Conversions / mo
                </span>
                <span className="type-subheading-sans tabular-nums text-[var(--color-slate-dark)]">
                  {formatCompactNumber(monthlyConversions)}
                </span>
              </div>
              <div className="col-span-2 rounded-[14px] bg-[var(--color-manilla)] p-4 flex flex-col gap-1">
                <span className="type-small text-[var(--color-slate-dark)]">
                  All-in blended CAC ({formatCompactNumber(closedCustomers)} customers/mo)
                </span>
                <span className="type-subheading-sans tabular-nums text-[var(--color-slate-dark)]">
                  {formatCurrency(blendedCac)}
                </span>
              </div>
            </div>

            <p className="type-small text-[var(--muted)]">
              Planning model only, not an auction guarantee. Book a 10-day audit for vertical CPC calibration and holdout sizing.
            </p>
          </div>

          <Button asChild variant="default" size="lg" className="w-full">
            <Link href="/contact?plan=partner">
              Review this model with a media buyer
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
