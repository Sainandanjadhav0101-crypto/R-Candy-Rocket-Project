"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShieldAlert, X } from "lucide-react";
import { navItems, site } from "@/data/site";
import { GitHubIcon, LogoMark } from "./logo";

function normalise(pathname: string) {
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    const current = normalise(pathname);
    return href === "/" ? current === "/" : current.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-caution/20 bg-[#1a1405]/95 text-[0.78rem] text-amber-100/90">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center sm:px-6">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-caution" aria-hidden="true" />
          <p>
            Educational research record — not a build or test guide.{" "}
            <Link href="/safety/" className="font-medium text-caution underline-offset-2 hover:underline">
              Read the safety statement
            </Link>
          </p>
        </div>
      </div>

      <div className="border-b border-line/80 bg-space-950/85 backdrop-blur-md">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.shortTitle} — home`}>
            <LogoMark className="h-9 w-9 transition-transform group-hover:scale-105" />
            <span className="leading-tight">
              <span className="block text-[0.95rem] font-semibold tracking-tight text-white">R-Candy Rocket</span>
              <span className="block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">Aerospace Research</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive(item.href)
                      ? "bg-space-800 text-white shadow-[inset_0_-2px_0_0_var(--color-accent)]"
                      : "text-muted hover:bg-space-850 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={site.repoUrl}
              className="hidden items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-muted transition-colors hover:border-line-strong hover:text-white sm:inline-flex"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-muted hover:text-white xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-navigation" className="border-t border-line bg-space-950 xl:hidden">
            <ul className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:grid-cols-2 sm:px-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block rounded-lg border px-4 py-3 ${
                      isActive(item.href)
                        ? "border-accent/50 bg-space-800 text-white"
                        : "border-transparent text-muted hover:border-line hover:bg-space-900 hover:text-white"
                    }`}
                  >
                    <span className="block text-sm font-medium">{item.longLabel}</span>
                    <span className="mt-0.5 block text-xs text-faint">{item.description}</span>
                  </Link>
                </li>
              ))}
              <li className="sm:col-span-2">
                <a
                  href={site.repoUrl}
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center gap-2 rounded-lg border border-line px-4 py-3 text-sm text-muted hover:text-white"
                >
                  <GitHubIcon /> github.com/{site.githubUser}
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
