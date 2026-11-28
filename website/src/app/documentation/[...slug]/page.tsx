import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MarkdownDocument } from "@/components/markdown";
import { Container } from "@/components/ui";
import { repoBlobUrl } from "@/data/site";
import { docHref, getAllDocs, getDocBySlug, getDocContent } from "@/lib/docs";

type Params = { slug: string[] };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getAllDocs().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) {
    return {};
  }
  return {
    title: doc.title,
    description: doc.summary || `${doc.title} — R-Candy Rocket Project documentation.`,
    alternates: { canonical: docHref(doc) },
  };
}

export default async function DocumentPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) {
    notFound();
  }
  const all = getAllDocs();
  const index = all.findIndex((entry) => entry.sourcePath === doc.sourcePath);
  const previous = index > 0 ? all[index - 1] : undefined;
  const next = index < all.length - 1 ? all[index + 1] : undefined;
  const siblings = all.filter((entry) => entry.section === doc.section);

  return (
    <Container className="grid gap-10 py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
      <aside className="hidden lg:block">
        <nav aria-label="Documents in this section" className="sticky top-32">
          <Link href="/documentation/" className="inline-flex items-center gap-2 text-sm text-faint hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All documentation
          </Link>
          <p className="eyebrow mb-3 mt-6">{doc.section}</p>
          <ul className="space-y-1 border-l border-line">
            {siblings.map((entry) => {
              const active = entry.sourcePath === doc.sourcePath;
              return (
                <li key={entry.sourcePath}>
                  <Link
                    href={docHref(entry)}
                    aria-current={active ? "page" : undefined}
                    className={`-ml-px block border-l py-1.5 pl-4 text-sm ${
                      active ? "border-accent text-white" : "border-transparent text-faint hover:border-line-strong hover:text-white"
                    }`}
                  >
                    {entry.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <article className="min-w-0">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-faint">
            <Link href="/documentation/" className="hover:text-white">
              Documentation
            </Link>{" "}
            / <span className="text-muted">{doc.sourcePath}</span>
          </nav>
          <a
            href={repoBlobUrl(doc.sourcePath)}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-accent-soft hover:text-white"
          >
            View source on GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <MarkdownDocument source={getDocContent(doc)} sourcePath={doc.sourcePath} />

        <nav aria-label="Document pagination" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {previous ? (
            <Link href={docHref(previous)} className="panel panel-hover p-4">
              <span className="inline-flex items-center gap-1 font-mono text-xs text-faint">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous
              </span>
              <span className="mt-1 block font-medium text-white">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={docHref(next)} className="panel panel-hover p-4 text-right">
              <span className="inline-flex items-center gap-1 font-mono text-xs text-faint">
                Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 block font-medium text-white">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>
    </Container>
  );
}
