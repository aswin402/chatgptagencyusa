"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--bg)]">
      <div className="flex w-full items-stretch justify-between min-h-14">
        {/* Far-left solid ink wordmark block + oxblood accent navigation tab to the 42% editorial axis */}
        <div className="flex items-stretch lg:min-w-[42%]">
          <Link
            href="/"
            className="flex items-center bg-[var(--ink)] px-4 sm:px-6 text-[var(--bg)] type-small font-medium tracking-[-0.02em] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            {siteConfig.shortName}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex flex-1 items-center gap-6 bg-[var(--accent)] px-6 text-[var(--accent-ink)]"
          >
            {siteConfig.navPrimary.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "py-2 type-small font-medium transition-opacity duration-150",
                    active
                      ? "underline underline-offset-4 decoration-2"
                      : "hover:underline hover:underline-offset-4"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right secondary links & single primary action */}
        <div className="flex items-stretch">
          <div className="hidden xl:flex items-center gap-6 px-6 text-[var(--ink)]">
            <Link
              href="/industries"
              className="editorial-link type-small text-[var(--muted)] hover:text-[var(--ink)]"
            >
              Industries
            </Link>
            <Link
              href="/glossary"
              className="editorial-link type-small text-[var(--muted)] hover:text-[var(--ink)]"
            >
              Glossary
            </Link>
            <Link
              href="/about"
              className="editorial-link type-small text-[var(--muted)] hover:text-[var(--ink)]"
            >
              About
            </Link>
          </div>

          <Button asChild variant="ink" className="hidden sm:inline-flex min-h-14 px-6">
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
            className="flex lg:hidden items-center justify-center gap-2 bg-[var(--accent)] px-4 min-h-14 text-[var(--accent-ink)] type-small font-medium cursor-pointer"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Responsive full-panel mobile navigation */}
      {menuOpen ? (
        <div
          id="mobile-site-menu"
          className="lg:hidden bg-[var(--ink)] text-[var(--bg)] editorial-frame py-8"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {siteConfig.navExtended.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col gap-0.5 py-1.5 transition-colors",
                    active ? "text-[var(--accent-ink)] underline underline-offset-4" : "text-[var(--bg)] hover:text-[var(--field-dark-muted)]"
                  )}
                >
                  <span className="type-lead font-medium">
                    {item.label}
                  </span>
                  {item.description ? (
                    <span className="type-small text-[var(--field-dark-muted)]">
                      {item.description}
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <div className="pt-4">
              <Button asChild size="lg" className="w-full">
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
