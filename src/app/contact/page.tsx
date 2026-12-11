import { Suspense } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { mediaAssets } from "@/data/media";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata = buildMetadata({
  title: "Contact: Book a 10-Day AI Visibility Audit or Scoping Call",
  description:
    "Connect directly with ChatGPT Agency USA principals in Austin and New York to scope a ChatGPT SEO audit, ChatGPT Ads test, or private OpenAI RAG build.",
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
        titleLines={["Talk directly to", "an architect."]}
        standfirst="No SDR qualification loops. Send your domain and objective, and Claire Callahan replies within one US business day with initial retrieval notes."
      />

      <section className="w-full bg-[var(--bg)] pb-24 md:pb-32">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Office & Partner Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="bg-[var(--surface)] p-6 flex flex-col gap-5">
              <div className="relative w-32 aspect-[3/4] overflow-clip bg-[var(--ink)]">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  sizes="128px"
                  className="object-cover photo-archival"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="type-lead font-medium text-[var(--ink)]">
                  Claire Callahan
                </p>
                <p className="type-small text-[var(--muted)]">
                  Managing Partner · Austin, TX
                </p>
                <p className="type-small text-[var(--ink)] pt-2">
                  Before our first 30-minute call, we test five commercial prompts for your category and inspect your live robots.txt so the meeting starts with real evidence.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-5 type-small text-[var(--muted)]">
              {siteConfig.offices.map((office) => (
                <address key={office.city} className="not-italic flex flex-col gap-0.5">
                  <span className="font-medium text-[var(--ink)]">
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

          {/* Right Form */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="bg-[var(--surface)] p-10 type-body text-[var(--muted)]">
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
