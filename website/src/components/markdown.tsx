import Link from "next/link";
import type { ReactNode } from "react";
import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { repoBlobUrl, repoTreeUrl } from "@/data/site";
import { docHref, getAllDocs, resolveRepoPath } from "@/lib/docs";
import { repoFileExists } from "@/lib/repo";

const ASSET_PATTERN = /\.(svg|png|jpe?g|webp|gif|csv|json|txt)$/i;

function resolveLink(sourcePath: string, href: string): { href: string; external: boolean } {
  if (/^(https?:|mailto:)/i.test(href)) {
    return { href, external: true };
  }
  if (href.startsWith("#")) {
    return { href, external: false };
  }

  const [pathPart, hash] = href.split("#");
  const target = resolveRepoPath(sourcePath, decodeURIComponent(pathPart));
  const suffix = hash ? `#${hash}` : "";
  const docs = getAllDocs();

  const doc =
    docs.find((entry) => entry.sourcePath === target) ??
    docs.find((entry) => entry.sourcePath === `${target}/README.md`) ??
    (target === "" ? docs.find((entry) => entry.sourcePath === "README.md") : undefined);
  if (doc) {
    return { href: `${docHref(doc)}${suffix}`, external: false };
  }

  if (target.startsWith("Images/") && ASSET_PATTERN.test(target)) {
    return { href: `/images/${target.slice("Images/".length)}`, external: false };
  }
  if (ASSET_PATTERN.test(target) && repoFileExists(target)) {
    return { href: `/repo/${target}`, external: false };
  }
  if (target === "website" || target.startsWith("website/") || target.startsWith("Code/") || target.startsWith("Images/")) {
    return { href: repoTreeUrl(target), external: true };
  }
  return { href: repoBlobUrl(target), external: true };
}

function resolveImage(sourcePath: string, src: string): string {
  if (/^https?:/i.test(src)) {
    return src;
  }
  const target = resolveRepoPath(sourcePath, src);
  if (target.startsWith("Images/")) {
    return `/images/${target.slice("Images/".length)}`;
  }
  return `/repo/${target}`;
}

export function MarkdownDocument({ source, sourcePath }: { source: string; sourcePath: string }) {
  return (
    <div className="prose-doc">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={{
          a: ({ href = "", children }: { href?: string; children?: ReactNode }) => {
            const resolved = resolveLink(sourcePath, href);
            if (resolved.external) {
              return (
                <a href={resolved.href} rel="noopener noreferrer">
                  {children}
                </a>
              );
            }
            if (resolved.href.startsWith("#") || resolved.href.startsWith("/images/") || resolved.href.startsWith("/repo/")) {
              return <a href={resolved.href}>{children}</a>;
            }
            return <Link href={resolved.href}>{children}</Link>;
          },
          // The website is dark-only, so light-scheme <picture> sources from GitHub READMEs are dropped.
          source: ({ srcSet, media }: { srcSet?: string; media?: string }) =>
            media?.includes("light") ? null : (
              <source srcSet={srcSet ? resolveImage(sourcePath, srcSet) : undefined} media={media} />
            ),
          img: ({ src, alt, width, height }) => {
            const resolvedSrc = typeof src === "string" ? resolveImage(sourcePath, src) : "";
            return (
              // eslint-disable-next-line @next/next/no-img-element -- static Markdown images
              <img src={resolvedSrc} alt={alt ?? ""} width={width} height={height} loading="lazy" decoding="async" />
            );
          },
        }}
      >
        {source}
      </Markdown>
    </div>
  );
}
