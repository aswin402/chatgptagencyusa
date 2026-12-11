"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const desktopLinks = [
    ...siteConfig.navPrimary,
    { label: "Industries", href: "/industries" },
    { label: "Glossary", href: "/glossary" },
    { label: "About", href: "/about" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--color-ivory-medium)] border-b border-[var(--color-stone)]">
      <div className="editorial-frame flex items-center justify-between gap-6 min-h-[72px]">
        {/* Left Wordmark — Sans 12px/13px weight 700 all-caps letter-spaced */}
        <Link
          href="/"
          className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-bold uppercase tracking-[0.11em] text-[var(--color-slate-dark)] whitespace-nowrap py-2"
        >
          {siteConfig.wordmark}
        </Link>

        {/* Right-aligned Navigation + Signature Filled Ivory Button (bottom-only 8px radius) */}
        <div className="flex items-center gap-6 lg:gap-7">
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {desktopLinks.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              const showChevron =
                item.href === "/services" || item.href === "/industries";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1 font-[family-name:var(--font-editorial-sans)] text-[13px] font-medium tracking-[-0.015em] py-2 transition-colors duration-150",
                    active
                      ? "text-[var(--color-slate-dark)] underline underline-offset-4 decoration-1"
                      : "text-[#6c6b65] hover:text-[var(--color-slate-dark)]"
                  )}
                >
                  <span>{item.label}</span>
                  {showChevron ? (
                    <ChevronDown size={12} strokeWidth={1.75} aria-hidden="true" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Signature Filled Ivory Button (#faf9f5, sharp top, 8px bottom radius, no shadow) */}
          <Button
            asChild
            variant="ivory"
            size="sm"
            className="hidden sm:inline-flex px-6 py-2.5 text-[13px] font-medium"
          >
            <Link href={siteConfig.primaryAction.href}>
              {siteConfig.primaryAction.label}
            </Link>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex lg:hidden items-center justify-center gap-2 bg-[var(--color-ivory-light)] rounded-t-none rounded-b-[8px] px-4 min-h-10 font-[family-name:var(--font-editorial-sans)] text-[13px] font-medium text-[var(--color-slate-dark)] cursor-pointer"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Calm Warm Parchment Mobile Drawer */}
      {menuOpen ? (
        <div
          id="mobile-site-menu"
          className="lg:hidden bg-[var(--color-ivory-light)] border-t border-[var(--color-stone)] editorial-frame py-8"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {siteConfig.navExtended.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col gap-0.5 py-2 border-b border-[var(--color-stone)]/60 last:border-b-0",
                    active
                      ? "text-[var(--color-slate-dark)]"
                      : "text-[var(--color-slate-dark)]"
                  )}
                >
                  <span className="font-[family-name:var(--font-editorial-sans)] text-[16px] font-semibold">
                    {item.label}
                  </span>
                  {item.description ? (
                    <span className="type-small text-[var(--muted)]">
                      {item.description}
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <div className="pt-4">
              <Button asChild variant="default" size="lg" className="w-full">
                <Link href={siteConfig.primaryAction.href}>
                  {siteConfig.primaryAction.label}
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
