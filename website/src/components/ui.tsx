import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CircleCheck, CircleDashed, CircleHelp, Database, Info, ShieldAlert, TriangleAlert } from "lucide-react";
import type { StageStatus } from "@/data/methodology";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: ReactNode;
  children?: ReactNode;
};

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-line">
      <div className="bg-grid grid-fade absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-80 w-[56rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative py-16 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-faint">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-muted">
              {title}
            </li>
          </ol>
        </nav>
        <p className="eyebrow fade-up">{eyebrow}</p>
        <h1 className="fade-up mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
        <div className="fade-up-delay mt-5 max-w-3xl text-lg leading-relaxed text-muted">{description}</div>
        {children && <div className="fade-up-delay mt-8">{children}</div>}
      </Container>
    </div>
  );
}

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, intro, children, className = "" }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-28 py-12 first:pt-4 ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={headingId} className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      {intro && <div className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{intro}</div>}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

export type TocItem = { id: string; label: string };

/** Two-column article layout with a sticky "On this page" index on large screens. */
export function ArticleLayout({ toc, children }: { toc: TocItem[]; children: ReactNode }) {
  return (
    <Container className="grid gap-10 py-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
      <aside className="hidden lg:block">
        <nav aria-label="On this page" className="sticky top-32">
          <p className="eyebrow mb-3">On this page</p>
          <ul className="space-y-1 border-l border-line">
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-faint transition-colors hover:border-accent hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="min-w-0 divide-y divide-line/70">{children}</div>
    </Container>
  );
}

/* ------------------------------------------------------------------ */
/* Content blocks                                                      */
/* ------------------------------------------------------------------ */

type CalloutVariant = "safety" | "info" | "record" | "pending";

const calloutStyles: Record<CalloutVariant, { box: string; icon: ReactNode; label: string }> = {
  safety: {
    box: "border-caution/40 bg-caution/[0.06] text-amber-50/90",
    icon: <ShieldAlert className="h-5 w-5 text-caution" aria-hidden="true" />,
    label: "text-caution",
  },
  info: {
    box: "border-accent/35 bg-accent/[0.05] text-[#d6e6f7]",
    icon: <Info className="h-5 w-5 text-accent" aria-hidden="true" />,
    label: "text-accent-soft",
  },
  record: {
    box: "border-line-strong bg-space-850 text-[#d3dcea]",
    icon: <TriangleAlert className="h-5 w-5 text-muted" aria-hidden="true" />,
    label: "text-white",
  },
  pending: {
    box: "border-dashed border-line-strong bg-space-900/70 text-muted",
    icon: <Database className="h-5 w-5 text-faint" aria-hidden="true" />,
    label: "text-white",
  },
};

export function Callout({
  variant = "info",
  title,
  children,
  className = "",
}: {
  variant?: CalloutVariant;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const style = calloutStyles[variant];
  return (
    <div role="note" className={`flex gap-4 rounded-xl border p-5 ${style.box} ${className}`}>
      <div className="mt-0.5 shrink-0">{style.icon}</div>
      <div className="min-w-0 space-y-2 text-sm leading-relaxed">
        <p className={`font-semibold ${style.label}`}>{title}</p>
        <div className="space-y-2">{children}</div>
      </div>
    </div>
  );
}

export function Card({
  icon,
  title,
  children,
  className = "",
}: {
  icon?: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`panel panel-hover p-6 ${className}`}>
      {icon && (
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-space-800 text-accent">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}

export function Figure({
  src,
  alt,
  number,
  caption,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  number?: string;
  caption: ReactNode;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <figure className="panel frame-marks overflow-hidden">
      <div className="bg-space-950/60 p-3 sm:p-5">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG diagrams */}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-sm leading-relaxed text-muted">
        {number && <span className="mr-2 font-mono text-xs uppercase tracking-wider text-accent">{number}</span>}
        {caption}
      </figcaption>
    </figure>
  );
}

export function DataTable({
  caption,
  columns,
  rows,
  monoColumns = [],
}: {
  caption: string;
  columns: string[];
  rows: ReactNode[][];
  monoColumns?: number[];
}) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="border-b border-line px-5 py-3 text-left font-mono text-xs uppercase tracking-wider text-faint">
            {caption}
          </caption>
          <thead>
            <tr className="bg-space-800/80">
              {columns.map((column) => (
                <th key={column} scope="col" className="px-5 py-3 font-semibold text-white">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t border-line/70 align-top hover:bg-space-850/60">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-5 py-3 leading-relaxed ${
                      monoColumns.includes(cellIndex) ? "font-mono text-accent-soft" : "text-muted"
                    } ${cellIndex === 0 ? "font-medium text-[#e3ebf6]" : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Equation({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 overflow-x-auto rounded-lg border border-line bg-space-950/70 px-5 py-4">
      <span className="equation">{children}</span>
      {label && <span className="shrink-0 font-mono text-xs text-faint">{label}</span>}
    </div>
  );
}

const statusMeta: Record<StageStatus, { label: string; className: string; icon: ReactNode }> = {
  completed: {
    label: "Completed",
    className: "border-ok/40 bg-ok/10 text-emerald-200",
    icon: <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  confirm: {
    label: "Team to confirm",
    className: "border-caution/40 bg-caution/10 text-amber-100",
    icon: <CircleHelp className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  proposed: {
    label: "Proposed",
    className: "border-accent/40 bg-accent/10 text-sky-100",
    icon: <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  "no-data": {
    label: "Data not documented",
    className: "border-line-strong bg-space-800 text-muted",
    icon: <Database className="h-3.5 w-3.5" aria-hidden="true" />,
  },
};

export function StatusBadge({ status }: { status: StageStatus }) {
  const meta = statusMeta[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${meta.className}`}
    >
      {meta.icon}
      {meta.label}
    </span>
  );
}

export function StatusLegend() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-faint">
      <span className="font-mono uppercase tracking-wider">Status key:</span>
      {(Object.keys(statusMeta) as StageStatus[]).map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const styles = {
    primary: "bg-accent text-space-950 hover:bg-accent-soft shadow-[0_0_0_1px_rgba(56,189,248,0.4),0_8px_30px_-8px_rgba(56,189,248,0.55)]",
    secondary: "border border-line-strong bg-space-850 text-white hover:border-accent/60",
    ghost: "text-accent-soft hover:text-white",
  } as const;
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ReferenceList({ items }: { items: { label: string; href?: string; note?: string }[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={item.label} className="flex gap-3 text-sm leading-relaxed text-muted">
          <span className="font-mono text-xs text-accent">[{index + 1}]</span>
          <span>
            {item.href ? (
              <a href={item.href} rel="noopener noreferrer" className="text-[#dbe7f6] underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                {item.label}
              </a>
            ) : (
              <span className="text-[#dbe7f6]">{item.label}</span>
            )}
            {item.note && <span className="block text-faint">{item.note}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
