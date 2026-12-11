import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="w-full bg-[var(--bg)] py-28 md:py-40">
      <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <p className="type-small text-[var(--accent)] font-medium tabular-nums">
            HTTP 404
          </p>
          <p className="type-lead text-[var(--muted)] max-w-[32ch]">
            That URL is not in our index. Check the sitemap, browse our field studies, or return to the homepage.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button asChild variant="ink">
              <Link href="/">Back to homepage</Link>
            </Button>
            <Link
              href="/blog"
              className="editorial-link inline-flex items-center type-small font-medium text-[var(--ink)]"
            >
              Read field studies
            </Link>
          </div>
        </div>

        <div className="lg:col-start-6 lg:col-span-7">
          <h1 className="type-display text-[var(--ink)]">Page not found.</h1>
        </div>
      </div>
    </section>
  );
}
