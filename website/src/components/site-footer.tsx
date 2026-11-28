import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { navItems, RECORD_DISCLAIMER, site } from "@/data/site";
import { GitHubIcon, LogoMark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-space-900/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="panel flex gap-4 border-caution/30 p-5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-caution" aria-hidden="true" />
          <div className="space-y-2 text-sm leading-relaxed text-amber-50/85">
            <p>
              <strong className="text-caution">Safety and scope statement.</strong> This website is an educational research
              record. It does not provide, and must not be used as, instructions for preparing propellants, assembling,
              igniting or testing rocket motors. Homemade rocket motors and propellants must not be manufactured, handled
              or tested without proper authorization, qualified supervision, suitable facilities and applicable safety
              controls.
            </p>
            <p className="text-amber-50/70">{RECORD_DISCLAIMER}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10" />
              <div>
                <p className="font-semibold text-white">{site.shortTitle}</p>
                <p className="text-xs text-faint">Student aerospace engineering research portfolio</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              An educational prototype and research demonstration exploring propulsion fundamentals, combustion science,
              nozzle theory and responsible engineering. Not a weapon, and not a product.
            </p>
            <a
              href={site.githubProfile}
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-accent-soft hover:text-white"
            >
              <GitHubIcon /> github.com/{site.githubUser}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-muted hover:text-white">
                {item.longLabel}
              </Link>
            ))}
            <a href={site.repoUrl} rel="noopener noreferrer" className="text-sm text-muted hover:text-white">
              Source repository
            </a>
            <Link href="/documentation/readme/" className="text-sm text-muted hover:text-white">
              Project report (README)
            </Link>
            <Link href="/documentation/security/" className="text-sm text-muted hover:text-white">
              Security &amp; content policy
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>Code released under the MIT License · Documentation under CC BY 4.0. See LICENSE in the repository.</p>
          <p className="font-mono">No experimental results on this site are fabricated or estimated.</p>
        </div>
      </div>
    </footer>
  );
}
