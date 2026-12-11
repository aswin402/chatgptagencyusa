import { Suspense } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { mediaAssets } from "@/data/media";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata = buildMetadata({
  title: "Contact: Book a 10-Day ChatGPT Ads Audit or Media Scoping Call",
  description:
    "Connect directly with ChatGPT Ads Agency USA principals in Austin and New York to scope OpenAI Ads Manager campaigns, shopping feeds, CAPI tracking, or Paid + GEO audits.",
  path: "/contact",
});

export default function ContactPage() {
  const portrait = mediaAssets.partnerPortrait;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        titleLines={["Talk directly to", "a media buyer."]}
        standfirst="No SDR qualification loops. Send your domain and target CAC, and Claire Callahan replies within one US business day with initial Context Hint and policy notes."
      />

      <section className="w-full pb-24 md:pb-32">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="paper-card-oat p-6 flex flex-col gap-5">
              <div className="relative w-32 aspect-[3/4] overflow-clip rounded-[16px]">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="type-subheading-sans text-[var(--color-slate-dark)]">
                  Claire Callahan
                </p>
                <p className="type-small text-[var(--muted)]">
                  Managing Partner · Austin, TX
                </p>
                <p className="type-small text-[var(--color-slate-dark)] pt-2">
                  Before our first 30-minute call, we test five buyer prompts in your vertical, check OpenAI policy eligibility, and review your feed and landing speed so the call starts with real data.
                </p>
              </div>
            </div>

            <div className="paper-card p-6 flex flex-col gap-5 type-small text-[var(--muted)]">
              {siteConfig.offices.map((office) => (
                <address
                  key={office.city}
                  className="not-italic flex flex-col gap-0.5"
                >
                  <span className="font-semibold text-[var(--color-slate-dark)]">
                    {office.city}, {office.state} ({office.timezone})
                  </span>
                  <span>{office.street}</span>
                  <span>
                    {office.city}, {office.state} {office.zip}
                  </span>
                  <span>{office.phone}</span>
                </address>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="paper-card p-10 type-body text-[var(--muted)]">
                  Loading intake form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
