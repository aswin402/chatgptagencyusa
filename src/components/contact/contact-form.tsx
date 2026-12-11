"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-controls";

const focusOptions = [
  { value: "audit", label: "10-Day ChatGPT Ads & GEO Audit ($3,500 fixed)" },
  { value: "partner", label: "ChatGPT Ads Growth Partner ($5,500/mo)" },
  { value: "scale", label: "Full-Funnel Ads + GEO Scale ($10,500/mo)" },
  { value: "chatgpt-ads-management", label: "ChatGPT Ads Management (OpenAI Ads Manager)" },
  { value: "chatgpt-shopping-product-feeds", label: "ChatGPT Shopping & Product Feeds" },
  { value: "chatgpt-ads-tracking-attribution", label: "OpenAI Pixel, CAPI & Attribution Setup" },
  { value: "conversational-landing-pages", label: "Thread-Matched Landing Pages & CRO" },
  { value: "chatgpt-ads-geo-audit", label: "Paid + Organic GEO Readiness Audit" },
] as const;

const budgetOptions = [
  "$5,000 – $15,000 / mo (Initial US ChatGPT Ads test)",
  "$15,000 – $35,000 / mo (Scaling Context Hints & Shopping Feeds)",
  "$35,000 – $100,000 / mo (Multi-SKU & Full-Funnel Paid + GEO)",
  "$100,000+ / mo (National US Enterprise Rollout)",
];

type FocusValue = (typeof focusOptions)[number]["value"];

function resolveInitialFocus(param: string | null): FocusValue {
  if (!param) return "audit";
  const match = focusOptions.find((opt) => opt.value === param);
  return match ? match.value : "audit";
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialFocus = resolveInitialFocus(
    searchParams.get("plan") ?? searchParams.get("service")
  );
  const initialDomain = searchParams.get("domain") ?? "";

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [website, setWebsite] = React.useState(initialDomain);
  const [focus, setFocus] = React.useState<FocusValue>(initialFocus);
  const [monthlyBudget, setMonthlyBudget] = React.useState(budgetOptions[0]);
  const [notes, setNotes] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<
    Record<string, string[] | undefined>
  >({});
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          website,
          focus,
          monthlyBudget,
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setErrorMessage(data.error ?? "Please verify your inputs.");
        setFieldErrors(data.fieldErrors ?? {});
        return;
      }

      setSubmittedRef(data.referenceId);
    } catch {
      setErrorMessage(
        `Network error submitting form. You can email ${siteConfig.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `[${submittedRef}] Audit Request: ${company}`
    )}&body=${encodeURIComponent(
      `Domain: ${website}\nFocus: ${focus}\nNotes: ${notes}`
    )}`;

    return (
      <div className="paper-card-manilla p-8 sm:p-10 flex flex-col gap-6">
        <p className="type-small font-semibold text-[var(--color-slate-dark)] tabular-nums">
          Reference {submittedRef}
        </p>
        <h2 className="type-display-serif text-[var(--color-slate-dark)]">
          Inquiry logged.
        </h2>
        <p className="type-body max-w-[46ch] text-[var(--color-slate-dark)]">
          Claire Callahan reviews every new domain and media brief personally and replies within one US business day with initial Context Hint observations and call windows.
        </p>
        <div className="paper-card p-5 type-small text-[var(--muted)] flex flex-col gap-1">
          <p>
            <strong className="text-[var(--color-slate-dark)] font-semibold">
              Domain:
            </strong>{" "}
            {website}
          </p>
          <p>
            <strong className="text-[var(--color-slate-dark)] font-semibold">
              Company:
            </strong>{" "}
            {company}
          </p>
          <p>
            <strong className="text-[var(--color-slate-dark)] font-semibold">
              Primary scope:
            </strong>{" "}
            {focusOptions.find((f) => f.value === focus)?.label}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Button asChild variant="ivory">
            <a href={mailtoHref}>Send copy via email client</a>
          </Button>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="inline-print-link type-small font-medium text-[var(--color-slate-dark)] cursor-pointer"
          >
            Submit another domain
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="paper-card p-6 sm:p-10 flex flex-col gap-6"
    >
      {errorMessage ? (
        <div
          role="alert"
          className="rounded-[12px] bg-[var(--color-clay)] text-[var(--color-ivory-light)] p-4 type-small font-medium"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Full name</Label>
          <Input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Jordan Alvarez"
          />
          {fieldErrors.name ? (
            <p className="type-small text-[var(--color-clay-deep)]">
              {fieldErrors.name[0]}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">Work email</Label>
          <Input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="jordan@company.com"
          />
          {fieldErrors.email ? (
            <p className="type-small text-[var(--color-clay-deep)]">
              {fieldErrors.email[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-company">Company</Label>
          <Input
            id="contact-company"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            aria-invalid={Boolean(fieldErrors.company)}
            placeholder="Kestrel Goods Co."
          />
          {fieldErrors.company ? (
            <p className="type-small text-[var(--color-clay-deep)]">
              {fieldErrors.company[0]}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-website">Primary domain</Label>
          <Input
            id="contact-website"
            required
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            aria-invalid={Boolean(fieldErrors.website)}
            placeholder="company.com"
          />
          {fieldErrors.website ? (
            <p className="type-small text-[var(--color-clay-deep)]">
              {fieldErrors.website[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-focus">Primary engagement focus</Label>
          <select
            id="contact-focus"
            value={focus}
            onChange={(e) => setFocus(e.target.value as FocusValue)}
            className="w-full min-h-12 rounded-[12px] border border-[var(--color-stone)] bg-[var(--color-ivory-light)] px-4 py-3 font-[family-name:var(--font-editorial-sans)] text-[15px] text-[var(--color-slate-dark)] focus-visible:border-[var(--color-slate-dark)] focus-visible:outline-none"
          >
            {focusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-budget">Planned monthly OpenAI media budget</Label>
          <select
            id="contact-budget"
            value={monthlyBudget}
            onChange={(e) => setMonthlyBudget(e.target.value)}
            className="w-full min-h-12 rounded-[12px] border border-[var(--color-stone)] bg-[var(--color-ivory-light)] px-4 py-3 font-[family-name:var(--font-editorial-sans)] text-[15px] text-[var(--color-slate-dark)] focus-visible:border-[var(--color-slate-dark)] focus-visible:outline-none"
          >
            {budgetOptions.map((band) => (
              <option key={band} value={band}>
                {band}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-notes">
          What products, target CAC/ROAS, or Context Hint categories matter most?
        </Label>
        <Textarea
          id="contact-notes"
          required
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          aria-invalid={Boolean(fieldErrors.notes)}
          placeholder="Example: We spend $40k/mo on Meta & Google Shopping with rising CPMs. We want to launch top-20 margin SKUs inside OpenAI Ads Manager with server-side CAPI and Triple Whale attribution."
        />
        {fieldErrors.notes ? (
          <p className="type-small text-[var(--color-clay-deep)]">
            {fieldErrors.notes[0]}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <Button type="submit" variant="default" size="lg" disabled={submitting}>
          {submitting ? "Submitting request..." : "Request audit & call"}
        </Button>
        <p className="type-small text-[var(--muted)]">
          Prefer direct email?{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-print-link text-[var(--color-slate-dark)] font-medium"
          >
            {siteConfig.email}
          </a>
        </p>
      </div>
    </form>
  );
}
