"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-controls";

const focusOptions = [
  { value: "audit", label: "10-Day AI Visibility Audit ($4,500 fixed)" },
  { value: "partner", label: "GEO & Engineering Partner ($8,500/mo)" },
  { value: "chatgpt-seo-geo", label: "ChatGPT SEO & GEO" },
  { value: "chatgpt-advertising", label: "ChatGPT Advertising & Paid Acquisition" },
  { value: "custom-gpt-development", label: "Custom GPTs & Enterprise RAG" },
  { value: "ai-workflow-automation", label: "Agentic Workflow Automation" },
  { value: "enterprise", label: "Enterprise Fixed-Scope Pilot ($18,000+)" },
] as const;

const budgetOptions = [
  "$4,500 – $10,000 (Audit or focused sprint)",
  "$10,000 – $25,000 (Quarterly GEO or Pilot)",
  "$25,000 – $75,000 (Enterprise RAG / Multi-channel)",
  "$75,000+ (Full US organizational rollout)",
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
      <div className="bg-[var(--ink)] text-[var(--bg)] p-8 sm:p-10 flex flex-col gap-6">
        <p className="type-small text-[var(--field-dark-muted)] tabular-nums">
          Reference {submittedRef}
        </p>
        <h2 className="type-head text-[var(--bg)]">Inquiry logged.</h2>
        <p className="type-lead max-w-[46ch] text-[var(--field-dark-ink)]">
          Claire Callahan reviews every new domain personally and replies within one US business day with initial crawler observations and available call windows.
        </p>
        <div className="bg-[var(--field-dark-surface)] p-5 type-small text-[var(--field-dark-muted)] flex flex-col gap-1">
          <p>
            <strong className="text-[var(--bg)] font-medium">Domain:</strong>{" "}
            {website}
          </p>
          <p>
            <strong className="text-[var(--bg)] font-medium">Company:</strong>{" "}
            {company}
          </p>
          <p>
            <strong className="text-[var(--bg)] font-medium">Primary scope:</strong>{" "}
            {focusOptions.find((f) => f.value === focus)?.label}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild variant="paper">
            <a href={mailtoHref}>Send copy via email client</a>
          </Button>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="editorial-link type-small text-[var(--field-dark-ink)] cursor-pointer"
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
      className="bg-[var(--surface)] p-6 sm:p-10 flex flex-col gap-6"
    >
      {errorMessage ? (
        <div
          role="alert"
          className="bg-[var(--accent)] text-[var(--accent-ink)] p-4 type-small font-medium"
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
            className="bg-[var(--bg)]"
          />
          {fieldErrors.name ? (
            <p className="type-small text-[var(--accent)]">{fieldErrors.name[0]}</p>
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
            className="bg-[var(--bg)]"
          />
          {fieldErrors.email ? (
            <p className="type-small text-[var(--accent)]">{fieldErrors.email[0]}</p>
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
            placeholder="Meridian Cloud Systems"
            className="bg-[var(--bg)]"
          />
          {fieldErrors.company ? (
            <p className="type-small text-[var(--accent)]">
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
            className="bg-[var(--bg)]"
          />
          {fieldErrors.website ? (
            <p className="type-small text-[var(--accent)]">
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
            className="w-full min-h-12 bg-[var(--bg)] px-4 py-3 type-body text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            {focusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-budget">Planned scope band</Label>
          <select
            id="contact-budget"
            value={monthlyBudget}
            onChange={(e) => setMonthlyBudget(e.target.value)}
            className="w-full min-h-12 bg-[var(--bg)] px-4 py-3 type-body text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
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
          What prompts, pipeline targets, or internal workflows matter most?
        </Label>
        <Textarea
          id="contact-notes"
          required
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          aria-invalid={Boolean(fieldErrors.notes)}
          placeholder="Example: We rank top 5 on Google for enterprise compliance software, but ChatGPT recommends two legacy competitors instead. We want a baseline citation audit and llms.txt plan."
          className="bg-[var(--bg)]"
        />
        {fieldErrors.notes ? (
          <p className="type-small text-[var(--accent)]">{fieldErrors.notes[0]}</p>
        ) : null}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Submitting request..." : "Request audit & call"}
        </Button>
        <p className="type-small text-[var(--muted)]">
          Prefer direct email?{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="editorial-link text-[var(--ink)] font-medium"
          >
            {siteConfig.email}
          </a>
        </p>
      </div>
    </form>
  );
}
