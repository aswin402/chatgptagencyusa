import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="w-full bg-[var(--color-slate-dark)] text-[var(--color-ivory-light)] pt-20 pb-14">
      <div className="editorial-frame flex flex-col gap-16">
        {/* Top Brand Row + Outlined Dark Action Buttons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[var(--color-slate-medium)]">
          <div className="flex flex-col gap-3 max-w-[46ch]">
            <Link
              href="/"
              className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-bold uppercase tracking-[0.12em] text-[var(--color-ivory-light)]"
            >
              {siteConfig.wordmark}
            </Link>
            <p className="font-[family-name:var(--font-editorial-serif)] text-[18px] leading-[1.45] text-[var(--color-cloud-medium)]">
              Independent US ChatGPT advertising, Context Hint media buying, and CAPI attribution studio in Austin and New York.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="outlinedDark" size="sm">
              <Link href="/tools">Run ads grader</Link>
            </Button>
            <Button asChild variant="ivory" size="sm">
              <Link href={siteConfig.primaryAction.href}>
                {siteConfig.primaryAction.label}
              </Link>
            </Button>
          </div>
        </div>

        {/* Multi-column Link Grid (12px Sans weight 600 headings, 12px Cloud Medium links, 8px gaps) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="flex flex-col gap-4">
            <p className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-semibold tracking-[-0.01em] text-[var(--color-ivory-light)]">
              US Offices
            </p>
            <div className="flex flex-col gap-4 font-[family-name:var(--font-editorial-sans)] text-[12px] leading-[1.5] text-[var(--color-cloud-medium)]">
              {siteConfig.offices.map((office) => (
                <address key={office.city} className="not-italic flex flex-col gap-0.5">
                  <span className="text-[var(--color-ivory-light)] font-medium">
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
                className="editorial-link text-[var(--color-ivory-light)] w-fit"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          {siteConfig.footerColumns.map((column) => (
            <div key={column.heading} className="flex flex-col gap-4">
              <p className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-semibold tracking-[-0.01em] text-[var(--color-ivory-light)]">
                {column.heading}
              </p>
              <ul className="flex flex-col gap-2 font-[family-name:var(--font-editorial-sans)] text-[12px] leading-[1.45] text-[var(--color-cloud-medium)]">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="editorial-link hover:text-[var(--color-ivory-light)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Independence Bar */}
        <div className="pt-8 border-t border-[var(--color-slate-medium)] flex flex-col md:flex-row md:items-center justify-between gap-4 font-[family-name:var(--font-editorial-sans)] text-[12px] text-[var(--color-cloud-medium)]">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}). Independent US agency; not affiliated with or endorsed by OpenAI.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link hover:text-[var(--color-ivory-light)]"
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
