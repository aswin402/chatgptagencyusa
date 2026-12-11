import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="w-full py-24 md:py-36">
      <div className="editorial-frame">
        <div className="paper-card-manilla p-10 sm:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-semibold tabular-nums text-[var(--muted)]">
              HTTP 404
            </span>
            <h1 className="type-display-serif text-[var(--color-slate-dark)]">
              Page not found.
            </h1>
            <p className="type-body text-[var(--color-slate-dark)] max-w-[44ch]">
              That URL is not in our index. Check the sitemap, browse our field studies, or return to the homepage.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center gap-5 lg:justify-end">
            <Button asChild variant="default">
              <Link href="/">Back to homepage</Link>
            </Button>
            <Link
              href="/blog"
              className="inline-print-link font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)]"
            >
              Read field studies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
