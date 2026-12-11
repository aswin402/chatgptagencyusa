import Link from "next/link";
import { siteConfig } from "@/config/site";
import { teamMembers } from "@/data/team";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ParallaxPhoto } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "About: Austin & New York ChatGPT Engineers & GEO Architects",
  description:
    "Meet the onshore US search architects and OpenAI systems engineers behind ChatGPT Agency USA in Austin, TX and New York, NY.",
  path: "/about",
  image: "/images/ai-strategy-wall.jpg",
});

const agencyPrinciples = [
  {
    title: "Measure probabilities, never cherry-picked prompts",
    detail:
      "A single favorable ChatGPT screenshot is meaningless. We score repeatable commercial prompt sets weekly and tie citations directly to CRM pipeline.",
  },
  {
    title: "Ship production code, not 60-page PDF decks",
    detail:
      "Recommendations buried in slide decks die in backlog triage. Our engineers open clean pull requests for schema, SSR pages, llms.txt, and RAG services.",
  },
  {
    title: "Stay strictly onshore and senior-led",
    detail:
      "The people scoping your audit in Austin or New York are the people reviewing your server logs, writing your field studies, and shipping your code.",
  },
  {
    title: "Keep client infrastructure completely independent",
    detail:
      "You own your GitHub repositories, prompt datasets, OpenAI organization keys, and ad accounts. Zero lock-in and zero pass-through token markups.",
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
        titleLines={["Austin & New York.", "Engineers first."]}
        standfirst="We founded ChatGPT Agency USA to replace recycled SEO hype and fragile AI demos with disciplined search architecture and auditable OpenAI software."
        metaNote="Independent US agency founded in 2024. Not affiliated with or endorsed by OpenAI."
        heroImage="heroStrategyRoom"
      />

      {/* Operating Principles */}
      <section className="w-full bg-[var(--surface)] py-20 md:py-28">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="type-head text-[var(--ink)]">How we operate</h2>
          </div>
          <div className="lg:col-start-6 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {agencyPrinciples.map((item) => (
              <div key={item.title} className="bg-[var(--bg)] p-6 flex flex-col gap-3">
                <h3 className="type-lead font-medium leading-tight text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="type-small text-[var(--muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Leadership Roster */}
      <section className="w-full bg-[var(--bg)] py-20 md:py-28">
        <div className="editorial-frame flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5">
              <h2 className="type-head text-[var(--ink)]">Practice leadership</h2>
            </div>
            <div className="lg:col-start-6 lg:col-span-7">
              <p className="type-body text-[var(--muted)] max-w-[52ch]">
                Every client engagement is led directly by one of our four principals across technical GEO, OpenAI engineering, conversational acquisition, and search infrastructure.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="bg-[var(--surface)] grid grid-cols-1 sm:grid-cols-12 gap-0"
              >
                <div className="sm:col-span-5">
                  <ParallaxPhoto
                    assetKey={member.portrait}
                    aspectClass="aspect-[3/4] sm:h-full"
                    className="h-full"
                    travelPercent={3}
                    sizes="(max-width: 768px) 100vw, 24vw"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-2">
                    <span className="type-small text-[var(--accent)] font-medium">
                      {member.city}
                    </span>
                    <h3 className="type-lead font-medium text-[var(--ink)]">
                      {member.name}
                    </h3>
                    <p className="type-small font-medium text-[var(--muted)]">
                      {member.role}
                    </p>
                    <p className="type-small text-[var(--ink)] pt-2">
                      {member.bio}
                    </p>
                    <p className="type-small text-[var(--muted)] pt-1">
                      {member.credentials}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="bg-[var(--bg)] px-2.5 py-1 type-small text-[var(--ink)]"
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

      {/* US Offices Band */}
      <section className="w-full bg-[var(--accent)] text-[var(--accent-ink)] py-16 md:py-24">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="type-head text-[var(--accent-ink)]">
              Work with our team
            </h2>
            <p className="type-lead max-w-[38ch] text-[var(--accent-ink)]/90">
              Start with a 10-day visibility audit or schedule a direct engineering scoping call.
            </p>
            <div className="pt-2">
              <Button asChild variant="paper" size="lg">
                <Link href="/contact">Book an audit</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {siteConfig.offices.map((office) => (
              <div
                key={office.city}
                className="bg-[var(--accent-strong)] p-6 flex flex-col gap-1.5"
              >
                <p className="type-lead font-medium">
                  {office.city}, {office.state}
                </p>
                <p className="type-small text-[var(--accent-ink)]/90">
                  {office.street}
                </p>
                <p className="type-small text-[var(--accent-ink)]/90">
                  {office.city}, {office.state} {office.zip}
                </p>
                <p className="type-small text-[var(--accent-ink)]/80 pt-2">
                  {office.phone} ({office.timezone})
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
