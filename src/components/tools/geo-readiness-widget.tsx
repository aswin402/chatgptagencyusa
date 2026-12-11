"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-controls";

interface CheckCriterion {
  id: string;
  label: string;
  weight: number;
  fixAction: string;
}

const criteria: CheckCriterion[] = [
  {
    id: "capi-pixel",
    label: "Deduplicated OpenAI Pixel + server-side Conversions API (CAPI) & UTM hygiene",
    weight: 26,
    fixAction: "Deploy deduplicated OpenAI Pixel + CAPI events synced to Shopify checkout or HubSpot SQL stages.",
  },
  {
    id: "context-hints",
    label: "Natural-language Context Hint clusters mapped from buyer prompts (not keyword lists)",
    weight: 24,
    fixAction: "Replace generic keyword lists with ad-group Context Hints describing buyer constraints and switching objections.",
  },
  {
    id: "sku-feeds",
    label: "Top 15–25 high-margin SKUs / offers rewritten for conversational use cases",
    weight: 20,
    fixAction: "Concentrate launch spend on top 15–25 margin SKUs and rewrite descriptions around real buyer problems.",
  },
  {
    id: "landing-lcp",
    label: "Thread-matched comparison landing pages painting under 1.0s mobile LCP",
    weight: 16,
    fixAction: "Route each Context Hint cluster to a sub-second comparison page confirming pricing and specs above the fold.",
  },
  {
    id: "organic-geo",
    label: "OAI-SearchBot & JSON-LD organic GEO covering ad-free Plus & Enterprise seats",
    weight: 14,
    fixAction: "Allow OAI-SearchBot and deploy server-rendered spec tables so paid ChatGPT seats still cite your brand.",
  },
];

const sectorPresets = [
  {
    id: "commerce",
    label: "Commerce & D2C",
    headline: "PFAS-Free Induction Pans",
    copy: "5-ply stainless. Lifetime US warranty. Free ship.",
    contextHint: "Home cooks comparing durable non-toxic stainless cookware for induction ranges under $600",
    cpcBand: "$3 – $5 baseline CPC",
  },
  {
    id: "saas",
    label: "B2B SaaS",
    headline: "Predictable OTel APM",
    copy: "SOC 2 traces & logs. No metric overage fees.",
    contextHint: "US engineering leads comparing Datadog alternatives for Next.js and OpenTelemetry under $2k/mo",
    cpcBand: "$8 – $22 competitive CPC",
  },
  {
    id: "finance",
    label: "Finance & Legal",
    headline: "US Treasury Sweep 4.8%",
    copy: "Multi-entity QuickBooks sync. Transparent fees.",
    contextHint: "Series A startup CFOs comparing US corporate treasury sweep accounts with FDIC coverage",
    cpcBand: "$10 – $25 high-LTV CPC",
  },
  {
    id: "consumer",
    label: "Consumer & Local",
    headline: "Austin Mini-Split Quote",
    copy: "Rebate-eligible installs. Transparent 24h pricing.",
    contextHint: "Texas homeowners comparing ductless mini-split HVAC installers and utility rebates",
    cpcBand: "$3 – $6 local CPC",
  },
] as const;

export function GeoReadinessWidget({ compact = false }: { compact?: boolean }) {
  const [domain, setDomain] = React.useState("kestrelgoods.com");
  const [sectorId, setSectorId] =
    React.useState<(typeof sectorPresets)[number]["id"]>("commerce");
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    "capi-pixel": false,
    "context-hints": true,
    "sku-feeds": false,
    "landing-lcp": true,
    "organic-geo": false,
  });

  const cleanDomain =
    domain
      .trim()
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "") || "yourdomain.com";
  const currentSector =
    sectorPresets.find((s) => s.id === sectorId) ?? sectorPresets[0];

  const score = criteria.reduce(
    (sum, item) => sum + (checked[item.id] ? item.weight : 0),
    0
  );

  const missingFixes = criteria.filter((item) => !checked[item.id]);

  const verdict =
    score >= 85
      ? "Scale-Ready OpenAI Ads Account"
      : score >= 55
        ? "Partial Readiness: Fix Tracking & Feeds First"
        : "High Waste Risk Before Launch";

  const toggleCriterion = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="paper-card-oat p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Controls */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
              Live ChatGPT Ads Readiness Grader
            </h3>
            <p className="type-body text-[var(--muted)] max-w-[54ch]">
              Toggle what your account already ships to score OpenAI Ads Manager readiness and preview a starter Context Hint &amp; Sponsored Unit spec.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="grader-domain">Target domain</Label>
              <Input
                id="grader-domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="yourdomain.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="block type-small font-medium text-[var(--color-slate-dark)]">
                Industry vertical
              </span>
              <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label="Industry vertical"
              >
                {sectorPresets.map((sector) => {
                  const active = sector.id === sectorId;
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      onClick={() => setSectorId(sector.id)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-10 rounded-[10px] px-3 py-1.5 font-[family-name:var(--font-editorial-sans)] text-[13px] font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-[var(--color-slate-dark)] text-[var(--color-ivory-light)]"
                          : "bg-[var(--color-ivory-light)] text-[var(--muted)] border border-[var(--color-stone)] hover:text-[var(--color-slate-dark)]"
                      )}
                    >
                      {sector.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="type-small font-medium text-[var(--color-slate-dark)] mb-2">
              Current OpenAI Ads &amp; attribution posture
            </legend>
            {criteria.map((item) => {
              const isOn = Boolean(checked[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCriterion(item.id)}
                  aria-pressed={isOn}
                  className={cn(
                    "w-full text-left flex items-start gap-3.5 rounded-[14px] border p-3.5 transition-colors cursor-pointer",
                    isOn
                      ? "bg-[var(--color-ivory-light)] border-[var(--color-slate-dark)] text-[var(--color-slate-dark)]"
                      : "bg-[var(--color-ivory-light)]/70 border-[var(--color-stone)] text-[var(--muted)] hover:bg-[var(--color-ivory-light)]"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[6px] transition-colors",
                      isOn
                        ? "bg-[var(--color-slate-dark)] text-[var(--color-ivory-light)]"
                        : "bg-[var(--color-oat-warm)] border border-[var(--color-stone)]"
                    )}
                    aria-hidden="true"
                  >
                    {isOn ? <Check size={13} strokeWidth={2.5} /> : null}
                  </span>
                  <span className="flex-1 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium leading-snug">
                    {item.label}
                  </span>
                  <span className="font-[family-name:var(--font-editorial-sans)] text-[13px] tabular-nums text-[var(--muted)] shrink-0">
                    +{item.weight}
                  </span>
                </button>
              );
            })}
          </fieldset>
        </div>

        {/* Right Live Output Card — Ivory Light (#faf9f5, 24px radius, 1px stone border, ONE Clay CTA) */}
        <div className="lg:col-span-5 paper-card p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-editorial-serif)] text-[clamp(3.25rem,5vw,4.25rem)] leading-none tabular-nums text-[var(--color-slate-dark)]">
                  {score}
                </span>
                <span className="font-[family-name:var(--font-editorial-sans)] text-[18px] text-[var(--muted)] tabular-nums">
                  / 100
                </span>
              </div>
              <span className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-semibold text-[var(--color-slate-dark)]">
                {currentSector.cpcBand}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="font-[family-name:var(--font-editorial-sans)] text-[17px] font-semibold text-[var(--color-slate-dark)]">
                {verdict}
              </p>
              <p className="type-small text-[var(--muted)]">
                Ads Readiness Index for {cleanDomain}
              </p>
            </div>

            <div
              className="h-1.5 w-full rounded-full bg-[var(--color-oat-warm)] overflow-hidden"
              role="progressbar"
              aria-valuenow={score}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="ChatGPT Ads readiness score"
            >
              <div
                className="h-full rounded-full bg-[var(--color-slate-dark)] transition-[width] duration-300 ease-out"
                style={{ width: `${score}%` }}
              />
            </div>

            <div className="mt-2 flex flex-col gap-2">
              <p className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-semibold text-[var(--muted)]">
                {missingFixes.length > 0
                  ? `Top ${Math.min(3, missingFixes.length)} gates to fix before scaling spend`
                  : "All five OpenAI Ads Manager gates checked"}
              </p>
              {missingFixes.length > 0 ? (
                <ul className="flex flex-col gap-2 type-small text-[var(--color-slate-dark)]">
                  {missingFixes.slice(0, 3).map((fix) => (
                    <li
                      key={fix.id}
                      className="rounded-[12px] bg-[var(--color-ivory-medium)] p-3.5 leading-snug"
                    >
                      {fix.fixAction}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-[12px] bg-[var(--color-ivory-medium)] p-3.5 type-small text-[var(--color-slate-dark)]">
                  Your foundation is solid. Move directly into bi-weekly Context Hint split tests and a 45-day US geo-holdout study.
                </p>
              )}
            </div>

            {!compact ? (
              <div className="mt-2 flex flex-col gap-2">
                <p className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-semibold text-[var(--muted)]">
                  Starter Context Hint &amp; Sponsored Unit spec
                </p>
                <pre className="rounded-[12px] bg-[var(--color-slate-dark)] p-4 text-[13px] leading-relaxed text-[var(--color-ivory-light)] overflow-x-auto">
{`# ${cleanDomain} (${currentSector.label})
Context Hint: "${currentSector.contextHint}"

Sponsored Unit (50/100 char spec):
- Headline (${currentSector.headline.length}/50): ${currentSector.headline}
- Copy (${currentSector.copy.length}/100): ${currentSector.copy}
- URL: https://${cleanDomain}/compare?utm_source=chatgpt&utm_medium=cpc`}
                </pre>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Button asChild variant="default" size="default" data-cursor="Audit">
              <Link
                href={`/contact?plan=audit&domain=${encodeURIComponent(cleanDomain)}`}
              >
                Audit {cleanDomain}
              </Link>
            </Button>
            {compact ? (
              <Link
                href="/tools"
                className="inline-print-link inline-flex items-center gap-1 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)]"
              >
                <span>Full ROAS &amp; Context Hint tools</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
