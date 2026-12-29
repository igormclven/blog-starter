"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import type { TocItem } from "@/lib/markdown";

interface TableOfContentsProps {
  items: TocItem[];
  variant?: "desktop" | "mobile";
}

function TocLinks({
  items,
  activeId,
  onNavigate,
}: {
  items: TocItem[];
  activeId: string | null;
  onNavigate?: () => void;
}) {
  return (
    <ol className="space-y-1.5 text-sm">
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <li key={item.id} className={item.depth === 3 ? "pl-4" : undefined}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              aria-current={active ? "location" : undefined}
              className={cn(
                "block rounded-md border-l-2 py-1 pl-3 leading-snug transition-colors",
                active
                  ? "border-accent font-semibold text-accent-strong"
                  : "border-line text-muted hover:border-line-strong hover:text-ink",
              )}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function TableOfContents({
  items,
  variant = "desktop",
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    if (items.length === 0) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first?.target.id) setActiveId(first.target.id);
      },
      { rootMargin: "-96px 0px -64% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  if (variant === "mobile") {
    return (
      <details className="surface-panel group mb-8 px-4 py-3 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
          En este artículo
          <span
            className="text-lg leading-none text-accent transition-transform group-open:rotate-45"
            aria-hidden="true"
          >
            +
          </span>
        </summary>
        <nav
          aria-label="Secciones del artículo en móvil"
          className="mt-3 border-t border-line pt-3"
        >
          <TocLinks items={items} activeId={activeId} />
        </nav>
      </details>
    );
  }

  return (
    <aside className="hidden lg:block" aria-label="Índice del artículo">
      <div className="sticky top-24">
        <p className="mb-3 text-xs font-bold tracking-[0.14em] text-muted uppercase">
          En este artículo
        </p>
        <nav aria-label="Secciones del artículo">
          <TocLinks items={items} activeId={activeId} />
        </nav>
      </div>
    </aside>
  );
}
