import path from "node:path";
import { readRepoFile, repoFileExists } from "./repo";

export type DocEntry = {
  /** URL segments under /documentation/ */
  slug: string[];
  /** Path relative to the repository root, using forward slashes */
  sourcePath: string;
  section: string;
  title: string;
  summary: string;
};

type SectionDefinition = {
  folder: string;
  slug: string;
  section: string;
  files: string[];
};

/** Ordered registry of every Markdown document published on the website. */
const SECTIONS: SectionDefinition[] = [
  {
    folder: "",
    slug: "",
    section: "Repository",
    files: ["README.md", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "SECURITY.md"],
  },
  {
    folder: "docs",
    slug: "docs",
    section: "Project Documents",
    files: [
      "project-motivation.md",
      "research-objectives.md",
      "literature-review.md",
      "engineering-methodology.md",
      "project-limitations.md",
      "lessons-learned.md",
      "future-research.md",
    ],
  },
  {
    folder: "Chemistry",
    slug: "chemistry",
    section: "Chemistry",
    files: ["README.md", "combustion-theory.md", "chemical-energy.md", "environmental-considerations.md"],
  },
  {
    folder: "Nozzle-Design",
    slug: "nozzle-design",
    section: "Nozzle Design",
    files: ["README.md", "de-laval-nozzle-theory.md", "compressible-flow.md"],
  },
  {
    folder: "Calculations",
    slug: "calculations",
    section: "Calculations",
    files: ["README.md", "fundamental-physics.md", "dimensional-analysis.md", "measurement-uncertainty.md"],
  },
  {
    folder: "Construction",
    slug: "construction",
    section: "Construction & Methodology",
    files: ["README.md", "project-workflow.md", "prototype-documentation.md", "inspection-record.md"],
  },
  {
    folder: "Safety",
    slug: "safety",
    section: "Safety",
    files: ["README.md", "risk-assessment.md", "laboratory-safety.md", "responsible-engineering.md"],
  },
  {
    folder: "Results",
    slug: "results",
    section: "Results",
    files: ["README.md", "observations.md", "limitations.md"],
  },
  {
    folder: "Images",
    slug: "images",
    section: "Images",
    files: ["README.md"],
  },
  {
    folder: "Code",
    slug: "code",
    section: "Code",
    files: ["README.md", "documentation-tools/README.md"],
  },
];

function slugFor(definition: SectionDefinition, file: string): string[] {
  const base = file.replace(/\.md$/i, "");
  if (definition.folder === "") {
    return [base.toLowerCase().replace(/_/g, "-")];
  }
  if (base.toLowerCase() === "readme") {
    return [definition.slug];
  }
  if (base.toLowerCase().endsWith("/readme")) {
    return [definition.slug, base.slice(0, -"/readme".length)];
  }
  return [definition.slug, base];
}

function extractTitle(markdown: string, fallback: string): string {
  const heading = markdown.match(/^#\s+(.+)$/m);
  return heading ? heading[1].replace(/[*_`]/g, "").trim() : fallback;
}

function extractSummary(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (
      line.length > 60 &&
      !line.startsWith("#") &&
      !line.startsWith("<") &&
      !line.startsWith("|") &&
      !line.startsWith("!") &&
      !line.startsWith("[") &&
      !line.startsWith("-") &&
      !line.startsWith(">")
    ) {
      const clean = line.replace(/\*\*|__|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
      return clean.length > 190 ? `${clean.slice(0, 187).trimEnd()}…` : clean;
    }
  }
  return "";
}

let cache: DocEntry[] | null = null;

export function getAllDocs(): DocEntry[] {
  if (cache) {
    return cache;
  }
  const entries: DocEntry[] = [];
  for (const definition of SECTIONS) {
    for (const file of definition.files) {
      const sourcePath = definition.folder ? `${definition.folder}/${file}` : file;
      if (!repoFileExists(sourcePath)) {
        throw new Error(`Documentation registry points to a missing file: ${sourcePath}`);
      }
      const markdown = readRepoFile(sourcePath);
      entries.push({
        slug: slugFor(definition, file),
        sourcePath,
        section: definition.section,
        title: extractTitle(markdown, file),
        summary: extractSummary(markdown),
      });
    }
  }
  cache = entries;
  return entries;
}

export function getDocBySlug(slug: string[]): DocEntry | undefined {
  const key = slug.join("/");
  return getAllDocs().find((entry) => entry.slug.join("/") === key);
}

export function getDocContent(entry: DocEntry): string {
  return readRepoFile(entry.sourcePath);
}

export function docHref(entry: DocEntry): string {
  return `/documentation/${entry.slug.join("/")}/`;
}

/** Resolve a link found inside a Markdown file to a repository path (posix). */
export function resolveRepoPath(fromSourcePath: string, href: string): string {
  const baseDir = path.posix.dirname(fromSourcePath);
  const joined = path.posix.normalize(path.posix.join(baseDir === "." ? "" : baseDir, href));
  return joined.replace(/^\.\//, "").replace(/\/$/, "");
}

export function groupDocsBySection(): { section: string; docs: DocEntry[] }[] {
  const groups = new Map<string, DocEntry[]>();
  for (const entry of getAllDocs()) {
    const list = groups.get(entry.section) ?? [];
    list.push(entry);
    groups.set(entry.section, list);
  }
  return Array.from(groups, ([section, docs]) => ({ section, docs }));
}
