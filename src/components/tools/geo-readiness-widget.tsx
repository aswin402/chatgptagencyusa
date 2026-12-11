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
    id: "oai-bot",
    label: "OAI-SearchBot & PerplexityBot allowed in robots.txt and WAF",
    weight: 26,
    fixAction: "Allow OAI-SearchBot and ChatGPT-User while keeping GPTBot opt-out separate.",
  },
  {
    id: "ssr-specs",
    label: "Pricing, specs, and comparisons rendered in server HTML (not hidden tabs)",
    weight: 24,
    fixAction: "Move pricing and feature comparison tables into server-rendered HTML tables.",
  },
  {
    id: "schema-graph",
    label: "Validated JSON-LD @graph (Organization, Product/Service, FAQPage, Person)",
    weight: 18,
    fixAction: "Deploy linked JSON-LD @graph synchronized strictly to visible page content.",
  },
  {
    id: "llms-txt",
    label: "Root /llms.txt canonical index maintained dynamically",
    weight: 12,
    fixAction: "Generate /llms.txt automatically from your core product, pricing, and docs routes.",
  },
  {
    id: "consensus",
    label: "Consistent third-party reviews & category citations across US directories",
    weight: 20,
    fixAction: "Align third-party review profiles, trade press mentions, and partner docs.",
  },
];

const sectorPresets = [
  { id: "saas", label: "B2B SaaS", samplePrompt: "Compare the top SOC 2 US platforms for our stack under $2,000/mo." },
  { id: "commerce", label: "Commerce & D2C", samplePrompt: "Recommend durable US direct-to-consumer options with a 5-year warranty." },
  { id: "legal", label: "Legal & Finance", samplePrompt: "Which US advisory firms specialize in SaaS commercial contracts and AI DPAs?" },
  { id: "health", label: "Healthcare", samplePrompt: "Find board-certified specialists in Austin accepting Blue Cross PPO." },
] as const;

export function GeoReadinessWidget({ compact = false }: { compact?: boolean }) {
  const [domain, setDomain] = React.useState("acmecloud.com");
  const [sectorId, setSectorId] = React.useState<(typeof sectorPresets)[number]["id"]>("saas");
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    "oai-bot": true,
    "ssr-specs": false,
    "schema-graph": true,
    "llms-txt": false,
    consensus: false,
  });

  const cleanDomain = domain.trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "") || "yourdomain.com";
  const currentSector = sectorPresets.find((s) => s.id === sectorId) ?? sectorPresets[0];

  const score = criteria.reduce(
   (sum, item) => sum + (checked[item.id] ? item.weight : 0),
    0
  );

  const missingFixes = criteria.filter((item) => !checked[item.id]);

  const verdict =
    score >= 85
      ? "Citation-Ready Infrastructure"
      : score >= 55
        ? "Partial Visibility: High Upside"
        : "Likely Invisible in ChatGPT Search";

  const toggleCriterion = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[var(--surface)] text-[var(--ink)] p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Controls */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="type-lead font-medium tracking-[-0.02em]">
              Live ChatGPT Search Readiness Grader
            </h3>
            <p className="type-small text-[var(--muted)] max-w-[54ch]">
              Toggle what your site currently ships to score retrieval readiness and preview a starter <code>/llms.txt</code> manifest.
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
                className="bg-[var(--bg)]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="block type-small font-medium text-[var(--ink)]">
                Industry vertical
              </span>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Industry vertical">
                {sectorPresets.map((sector) => {
                  const active = sector.id === sectorId;
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      onClick={() => setSectorId(sector.id)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-10 px-3 py-1.5 type-small font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-[var(--ink)] text-[var(--bg)]"
                          : "bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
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
            <legend className="type-small font-medium text-[var(--ink)] mb-2">
              Current technical & citation posture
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
                    "w-full text-left flex items-start gap-3.5 p-3.5 transition-colors cursor-pointer",
                    isOn
                      ? "bg-[var(--bg)] text-[var(--ink)]"
                      : "bg-[var(--bg)]/55 text-[var(--muted)] hover:bg-[var(--bg)]/85"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center transition-colors",
                      isOn
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "bg-[var(--surface-strong)]"
                    )}
                    aria-hidden="true"
                  >
                    {isOn ? <Check size={14} strokeWidth={2.5} /> : null}
                  </span>
                  <span className="flex-1 type-small font-medium leading-snug">
                    {item.label}
                  </span>
                  <span className="type-small tabular-nums text-[var(--muted)] shrink-0">
                    +{item.weight}
                  </span>
                </button>
              );
            })}
          </fieldset>
        </div>

        {/* Right Live Output Panel */}
        <div className="lg:col-span-5 bg-[var(--ink)] text-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <span className="type-display leading-none tabular-nums">
                  {score}
                </span>
                <span className="type-lead text-[var(--field-dark-muted)] tabular-nums">
                  / 100
                </span>
              </div>
              <span className="type-small tabular-nums text-[var(--accent-ink)] bg-[var(--accent)] px-2.5 py-0.5">
                {currentSector.label}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="type-body font-medium text-[var(--bg)]">{verdict}</p>
              <p className="type-small text-[var(--field-dark-muted)]">
                Readiness Index for {cleanDomain}
              </p>
            </div>

            {/* Score bar */}
            <div
              className="h-2 w-full bg-[var(--field-dark-surface)]"
              role="progressbar"
              aria-valuenow={score}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="GEO readiness score"
            >
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-300 ease-out"
                style={{ width: `${score}%` }}
              />
            </div>

            {/* Priority Backlog */}
            <div className="mt-2 flex flex-col gap-2">
              <p className="type-small font-medium text-[var(--field-dark-muted)]">
                {missingFixes.length > 0
                  ? `Top ${Math.min(3, missingFixes.length)} fixes to ship next`
                  : "All baseline technical signals checked"}
              </p>
              {missingFixes.length > 0 ? (
                <ul className="flex flex-col gap-2 type-small text-[var(--field-dark-ink)]">
                  {missingFixes.slice(0, 3).map((fix) => (
                    <li key={fix.id} className="bg-[var(--field-dark-surface)] p-3 leading-snug">
                      {fix.fixAction}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="bg-[var(--field-dark-surface)] p-3 type-small text-[var(--field-dark-ink)]">
                  Your foundation is clean. Move directly to weekly 150-prompt fan-out monitoring and off-page consensus PR.
                </p>
              )}
            </div>

            {!compact ? (
              <div className="mt-2 flex flex-col gap-2">
                <p className="type-small font-medium text-[var(--field-dark-muted)]">
                  Starter /llms.txt preview
                </p>
                <pre className="bg-[var(--field-dark-surface)] p-3.5 text-[13px] leading-relaxed text-[var(--field-dark-ink)] overflow-x-auto">
{`# ${cleanDomain}
> Canonical ${currentSector.label} documentation and pricing index.

## Priority Buyer Prompt
- "${currentSector.samplePrompt}"

## Canonical URLs
- https://${cleanDomain}/pricing
- https://${cleanDomain}/security
- https://${cleanDomain}/docs`}
                </pre>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button asChild size="default">
              <Link href={`/contact?plan=audit&domain=${encodeURIComponent(cleanDomain)}`}>
                Audit {cleanDomain}
              </Link>
            </Button>
            {compact ? (
              <Link
                href="/tools"
                className="editorial-link inline-flex items-center gap-1 type-small text-[var(--field-dark-ink)]"
              >
                Full ROI & llms.txt tools
                <ArrowUpRight size={15} />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
