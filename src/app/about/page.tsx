import Link from "next/link";
import { siteConfig } from "@/config/site";
import { teamMembers } from "@/data/team";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ParallaxPhoto } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "About: Austin & New York ChatGPT Ads Buyers & CAPI Engineers",
  description:
    "Meet the onshore US paid AI media buyers, shopping feed architects, and attribution engineers behind ChatGPT Ads Agency USA in Austin, TX and New York, NY.",
  path: "/about",
  image: "/images/plate-retrieval-corridor.jpg",
});

const agencyPrinciples = [
  {
    title: "Optimize for verified revenue, never vanity CTR",
    detail:
      "Native ChatGPT Ads CTR (~0.91%) behaves nothing like Google Search. We wire OpenAI Pixel + CAPI to Shopify or HubSpot and validate incremental ROAS via matched-market holdouts.",
  },
  {
    title: "Build Context Hints & feeds, not keyword spreadsheets",
    detail:
      "Recycled Google keyword lists and 10,000-SKU catalog dumps waste OpenAI auction spend. We craft conversational Context Hints and top-25 margin SKU use-case feeds.",
  },
  {
    title: "Stay strictly onshore and senior-led",
    detail:
      "The Austin and New York partners scoping your audit are the people tuning your bids, writing your CAPI pipelines, and reviewing weekly contribution margin.",
  },
  {
    title: "Zero media markup and 100% client ownership",
    detail:
      "Your OpenAI Ads Manager account runs directly on your own US card on a flat agency retainer—you keep every pixel, feed, landing page, and auction dataset.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        titleLines={["Austin & New York.", "Buyers & engineers."]}
        standfirst="We founded ChatGPT Ads Agency USA to replace percentage-of-spend PPC markups and keyword guesswork with disciplined OpenAI Ads Manager execution and server-side attribution."
        metaNote="Independent US advertising agency founded in 2024. Not affiliated with or endorsed by OpenAI."
        heroImage="heroStrategyRoom"
      />

      <section className="w-full pb-16">
        <div className="editorial-frame">
          <div className="paper-card-oat p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                How we operate
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {agencyPrinciples.map((item) => (
                <div key={item.title} className="paper-card p-6 flex flex-col gap-2">
                  <h3 className="font-[family-name:var(--font-editorial-sans)] text-[17px] font-semibold leading-snug text-[var(--color-slate-dark)]">
                    {item.title}
                  </h3>
                  <p className="type-small text-[var(--muted)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="editorial-frame flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                Practice leadership
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="type-body text-[var(--muted)] max-w-[52ch]">
                Every client account is led directly by our four partners across Context Hint strategy, OpenAI Ads Manager media buying, CAPI/feed engineering, and holdout experimentation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="paper-card p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
              >
                <div className="sm:col-span-5">
                  <ParallaxPhoto
                    assetKey={member.portrait}
                    aspectClass="aspect-[3/4]"
                    roundedClass="rounded-[16px]"
                    travelPercent={3}
                    sizes="(max-width: 768px) 100vw, 24vw"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-medium text-[var(--muted)]">
                      {member.city}
                    </span>
                    <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                      {member.name}
                    </h3>
                    <p className="type-small font-medium text-[var(--muted)]">
                      {member.role}
                    </p>
                    <p className="type-small text-[var(--color-slate-dark)] pt-2">
                      {member.bio}
                    </p>
                    <p className="type-small text-[var(--muted)] pt-1">
                      {member.credentials}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-[8px] bg-[var(--color-ivory-medium)] px-2.5 py-1 font-[family-name:var(--font-editorial-sans)] text-[12px] text-[var(--color-slate-dark)]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 pb-24">
        <div className="editorial-frame">
          <div className="paper-card-manilla p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-4">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                Work with our team
              </h2>
              <p className="type-body max-w-[38ch] text-[var(--color-slate-dark)]">
                Start with a 10-day ChatGPT Ads &amp; GEO audit or schedule a direct media scoping call.
              </p>
              <div className="pt-2">
                <Button asChild variant="default" size="lg">
                  <Link href="/contact">Book an ads audit</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {siteConfig.offices.map((office) => (
                <div
                  key={office.city}
                  className="paper-card p-6 flex flex-col gap-1.5"
                >
                  <p className="type-subheading-sans text-[var(--color-slate-dark)]">
                    {office.city}, {office.state}
                  </p>
                  <p className="type-small text-[var(--muted)]">
                    {office.street}
                  </p>
                  <p className="type-small text-[var(--muted)]">
                    {office.city}, {office.state} {office.zip}
                  </p>
                  <p className="type-small text-[var(--color-slate-dark)] pt-2">
                    {office.phone} ({office.timezone})
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
