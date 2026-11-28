import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { GitHubIcon } from "@/components/logo";
import { Container, PageHeader } from "@/components/ui";
import { repoBlobUrl, site } from "@/data/site";
import { docHref, groupDocsBySection } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Documentation",
  description: "All Markdown documentation of the R-Candy Rocket Project repository, rendered for the web.",
  alternates: { canonical: "/documentation/" },
};

export default function DocumentationIndexPage() {
  const groups = groupDocsBySection();
  const total = groups.reduce((count, group) => count + group.docs.length, 0);

  return (
    <>
      <PageHeader
        eyebrow="Documentation"
        title="Project Documentation"
        description={
          <p>
            {total} Markdown documents from the repository, rendered directly from source. Each document links to its
            original file on GitHub.
          </p>
        }
      >
        <a
          href={site.repoUrl}
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-space-850 px-4 py-2.5 text-sm font-semibold text-white hover:border-accent/60"
        >
          <GitHubIcon /> {site.githubUser}/{site.repoName}
        </a>
      </PageHeader>
      <Container className="py-12">
        <div className="space-y-12">
          {groups.map((group) => (
            <section key={group.section} aria-labelledby={`group-${group.section}`}>
              <h2 id={`group-${group.section}`} className="eyebrow">
                {group.section}
              </h2>
              <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.docs.map((doc) => (
                  <li key={doc.sourcePath} className="panel panel-hover flex flex-col p-5">
                    <Link href={docHref(doc)} className="group flex items-start gap-3">
                      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="font-semibold text-white group-hover:text-accent-soft">{doc.title}</span>
                    </Link>
                    {doc.summary && <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{doc.summary}</p>}
                    <div className="mt-4 flex items-center justify-between font-mono text-[0.7rem] text-faint">
                      <span>{doc.sourcePath}</span>
                      <a href={repoBlobUrl(doc.sourcePath)} rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                        Source <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
