"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Maximize2, PenTool, X } from "lucide-react";
import type { GalleryItem } from "@/lib/gallery";

type Filter = "all" | "photograph" | "conceptual";

const filterLabels: Record<Filter, string> = {
  all: "All",
  photograph: "Original photographs",
  conceptual: "Conceptual illustrations",
};

function KindBadge({ kind }: { kind: GalleryItem["kind"] }) {
  return kind === "photograph" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ok/40 bg-space-950/85 px-2.5 py-1 text-[0.7rem] font-medium text-emerald-200">
      <Camera className="h-3 w-3" aria-hidden="true" /> Original photograph
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-space-950/85 px-2.5 py-1 text-[0.7rem] font-medium text-sky-100">
      <PenTool className="h-3 w-3" aria-hidden="true" /> Conceptual illustration — not a photograph
    </span>
  );
}

export function Gallery({
  items,
  showFilters = true,
  limit,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
  limit?: number;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const visible = useMemo(() => {
    const filtered = filter === "all" ? items : items.filter((item) => item.kind === filter);
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [filter, items, limit]);

  const close = useCallback(() => {
    setActiveIndex(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((index) => (index === null ? index : (index + direction + visible.length) % visible.length));
    },
    [visible.length],
  );

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowRight") {
        step(1);
      } else if (event.key === "ArrowLeft") {
        step(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, step]);

  const photographCount = items.filter((item) => item.kind === "photograph").length;
  const active = activeIndex === null ? null : visible[activeIndex];

  return (
    <div>
      {showFilters && (
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter gallery">
          {(Object.keys(filterLabels) as Filter[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                filter === key
                  ? "border-accent/60 bg-accent/10 text-white"
                  : "border-line text-muted hover:border-line-strong hover:text-white"
              }`}
            >
              {filterLabels[key]}
            </button>
          ))}
        </div>
      )}

      {filter === "photograph" && photographCount === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong bg-space-900/70 p-8 text-center">
          <Camera className="mx-auto h-8 w-8 text-faint" aria-hidden="true" />
          <p className="mt-3 font-medium text-white">Original project photographs have not been uploaded yet.</p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
            The project team will add its own photographs to the repository. No AI-generated or stock images are used to
            represent the actual prototype.
          </p>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, index) => (
            <li key={item.file}>
              <figure className="panel panel-hover group flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-space-950 text-left"
                  onClick={(event) => {
                    lastTrigger.current = event.currentTarget;
                    setActiveIndex(index);
                  }}
                  aria-label={`Enlarge: ${item.title}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, SVG and photo assets */}
                  <img
                    src={`/images/${item.file}`}
                    alt={item.alt}
                    width={item.width ?? 1200}
                    height={item.height ?? 900}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${item.kind === "photograph" ? "object-cover" : "object-contain px-3 pb-3 pt-12"}`}
                  />
                  <span className="absolute left-3 top-3">
                    <KindBadge kind={item.kind} />
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-space-950/80 text-muted opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col border-t border-line p-4">
                  <span className="text-sm font-semibold text-white">{item.title}</span>
                  <span className="mt-1 text-sm leading-relaxed text-muted">{item.caption}</span>
                  {(item.credit || item.date) && (
                    <span className="mt-2 font-mono text-[0.7rem] text-faint">
                      {[item.credit, item.date].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex flex-col bg-space-950/95 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              close();
            }
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{active.title}</p>
              <p className="font-mono text-xs text-faint">
                {(activeIndex ?? 0) + 1} / {visible.length}
              </p>
            </div>
            <button
              ref={closeButton}
              type="button"
              onClick={close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-muted hover:text-white"
              aria-label="Close enlarged view"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8" onClick={(event) => {
            if (event.target === event.currentTarget) {
              close();
            }
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- enlarged view */}
            <img
              src={`/images/${active.file}`}
              alt={active.alt}
              className="max-h-full max-w-full rounded-lg border border-line bg-space-900 object-contain p-2"
            />
            {visible.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-space-900/90 text-white hover:border-accent sm:left-6"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-space-900/90 text-white hover:border-accent sm:right-6"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          <div className="border-t border-line px-4 py-4 sm:px-6">
            <div className="mx-auto flex max-w-4xl flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
              <KindBadge kind={active.kind} />
              <p className="text-sm leading-relaxed text-muted">{active.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
