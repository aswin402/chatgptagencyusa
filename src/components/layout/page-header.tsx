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
    <section className="w-full bg-[var(--bg)] pt-10 sm:pt-14 pb-16 md:pb-24">
      <div className="editorial-frame flex flex-col gap-10 md:gap-14">
        {/* Top Row: Breadcrumb left, Editorial 42%-Axis Title right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5 lg:pr-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 type-small text-[var(--muted)]">
              {breadcrumbs.map((crumb, idx) => (
                <span key={crumb.label} className="inline-flex items-center gap-2">
                  {idx > 0 ? <span aria-hidden="true">/</span> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="editorial-link hover:text-[var(--ink)]">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[var(--ink)] font-medium">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>

            <p className="type-lead max-w-[34ch] text-[var(--ink)]">
              {standfirst}
            </p>

            {metaNote ? (
              <p className="type-small text-[var(--muted)] max-w-[34ch]">
                {metaNote}
              </p>
            ) : null}
          </div>

          <div className="lg:col-start-6 lg:col-span-7">
            <MaskedHeadline
              as="h1"
              lines={titleLines}
              className="text-[clamp(2.4rem,5.4vw,5.25rem)] text-[var(--ink)]"
            />
          </div>
        </div>

        {heroImage ? (
          <ParallaxPhoto
            assetKey={heroImage}
            aspectClass="aspect-[16/9] md:aspect-[21/9]"
            priority
            travelPercent={5}
            sizes="100vw"
            showCaption
          />
        ) : null}
      </div>
    </section>
  );
}
