import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative bg-[var(--field-dark)] text-[var(--field-dark-ink)] min-h-[82svh] flex flex-col justify-between pt-14 md:pt-20 pb-8">
      {/* Top 4 Editorial Columns */}
      <div className="editorial-frame grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        <div className="lg:col-span-3 flex flex-col gap-4">
          <p className="type-small font-medium text-[var(--field-dark-ink)]">
            US Offices
          </p>
          <div className="flex flex-col gap-5 type-small text-[var(--field-dark-muted)]">
            {siteConfig.offices.map((office) => (
              <address key={office.city} className="not-italic flex flex-col gap-0.5">
                <span className="text-[var(--field-dark-ink)] font-medium">
                  {office.city}, {office.state}
                </span>
                <span>{office.street}</span>
                <span>
                  {office.city}, {office.state} {office.zip}
                </span>
                <span>{office.phone}</span>
              </address>
            ))}
            <a
              href={`mailto:${siteConfig.email}`}
              className="editorial-link text-[var(--field-dark-ink)] w-fit"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        {siteConfig.footerColumns.map((column) => (
          <div key={column.heading} className="lg:col-span-3 flex flex-col gap-4">
            <p className="type-small font-medium text-[var(--field-dark-ink)]">
              {column.heading}
            </p>
            <ul className="flex flex-col gap-2.5 type-small text-[var(--field-dark-muted)]">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="editorial-link hover:text-[var(--field-dark-ink)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Middle Quiet Field + Full-Width Edge-to-Edge Wordmark Close */}
      <div className="editorial-frame mt-20 md:mt-28 flex flex-col gap-6">
        <div className="w-full" aria-hidden="true">
          <svg
            viewBox="0 0 1200 112"
            className="w-full h-auto block fill-[var(--field-dark-ink)]"
            role="presentation"
          >
            <text
              x="0"
              y="95"
              textLength="1200"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="var(--font-hanken), 'Hanken Grotesk', sans-serif"
              fontWeight="500"
              fontSize="106"
              letterSpacing="-4"
            >
              {siteConfig.wordmark}
            </text>
          </svg>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 type-small text-[var(--field-dark-muted)]">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}). Independent US agency; not affiliated with or endorsed by OpenAI.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link hover:text-[var(--field-dark-ink)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
