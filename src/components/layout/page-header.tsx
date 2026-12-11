import Link from "next/link";
import type { MediaAssetKey } from "@/data/media";
import { MaskedHeadline, ParallaxPhoto } from "@/components/motion/primitives";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface EditorialPageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  titleLines: string[];
  standfirst: string;
  metaNote?: string;
  heroImage?: MediaAssetKey;
}

export function EditorialPageHeader({
  breadcrumbs,
  titleLines,
  standfirst,
  metaNote,
  heroImage,
}: EditorialPageHeaderProps) {
  return (
    <section className="w-full bg-[var(--color-ivory-medium)] pt-14 sm:pt-20 pb-16 md:pb-20">
      <div className="editorial-frame flex flex-col gap-10 md:gap-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]"
        >
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {idx > 0 ? <span aria-hidden="true">/</span> : null}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="editorial-link hover:text-[var(--color-slate-dark)]"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[var(--color-slate-dark)] font-medium">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {/* Anthropic Dual-Column Header: Bold Sans Heading Left, 20px Serif Standfirst Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-10 border-b border-[var(--color-stone)]">
          <div className="lg:col-span-7">
            <MaskedHeadline
              as="h1"
              lines={titleLines}
              className="type-heading-sans text-[var(--color-slate-dark)]"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:pt-2">
            <p className="type-body text-[var(--color-slate-dark)]">
              {standfirst}
            </p>
            {metaNote ? (
              <p className="type-small text-[var(--muted)]">{metaNote}</p>
            ) : null}
          </div>
        </div>

        {heroImage ? (
          <div className="rounded-[24px] overflow-clip border border-[var(--color-stone)] bg-[var(--color-ivory-light)]">
            <ParallaxPhoto
              assetKey={heroImage}
              aspectClass="aspect-[16/9] md:aspect-[21/9]"
              priority
              travelPercent={4}
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
