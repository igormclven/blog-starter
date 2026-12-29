"use client";

import { useMemo, useSyncExternalStore } from "react";

import { SearchIcon } from "@/components/icons";
import { PostCard } from "@/components/post-card";
import {
  filterPosts,
  isPostSort,
  POST_SORTS,
  type PostSort,
} from "@/lib/search";
import type { PostSummary } from "@/lib/types";

export interface ExplorerTag {
  slug: string;
  name: string;
  count: number;
}

interface ArticleExplorerProps {
  posts: PostSummary[];
  tags: ExplorerTag[];
}

const LOCATION_EVENT = "blog-starter:location-change";

function subscribeToLocation(onStoreChange: () => void): () => void {
  window.addEventListener("popstate", onStoreChange);
  window.addEventListener(LOCATION_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener(LOCATION_EVENT, onStoreChange);
  };
}

function getLocationSearch(): string {
  return window.location.search;
}

function getServerLocationSearch(): string {
  return "";
}

interface Filters {
  query: string;
  activeTag: string | null;
  sort: PostSort;
}

function parseFilters(search: string, tags: ExplorerTag[]): Filters {
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const candidateTag = params.get("etiqueta");
  const activeTag =
    candidateTag && tags.some((tag) => tag.slug === candidateTag)
      ? candidateTag
      : null;
  const candidateSort = params.get("orden");
  const sort = isPostSort(candidateSort) ? candidateSort : "recientes";
  return { query, activeTag, sort };
}

function buildSearchString(filters: Filters): string {
  const params = new URLSearchParams();
  if (filters.query.length > 0) params.set("q", filters.query);
  if (filters.activeTag) params.set("etiqueta", filters.activeTag);
  if (filters.sort !== "recientes") params.set("orden", filters.sort);
  return params.toString();
}

function replaceLocation(search: string) {
  const nextUrl = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`;
  window.history.replaceState(null, "", nextUrl);
  window.dispatchEvent(new Event(LOCATION_EVENT));
}

export function ArticleExplorer({ posts, tags }: ArticleExplorerProps) {
  const search = useSyncExternalStore(
    subscribeToLocation,
    getLocationSearch,
    getServerLocationSearch,
  );
  const filters = useMemo(() => parseFilters(search, tags), [search, tags]);
  const { query, activeTag, sort } = filters;

  function updateFilters(patch: Partial<Filters>) {
    replaceLocation(buildSearchString({ ...filters, ...patch }));
  }

  function clearFilters() {
    replaceLocation("");
  }

  const results = useMemo(
    () => filterPosts(posts, { query, tag: activeTag, sort }),
    [posts, query, activeTag, sort],
  );

  const hasFilters =
    query.trim().length > 0 || activeTag !== null || sort !== "recientes";
  const total = posts.length;

  return (
    <div>
      <div className="surface-panel p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.5fr_0.8fr]">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">
              Buscar artículos
            </span>
            <span className="relative block">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted" />
              <input
                type="search"
                name="q"
                value={query}
                onChange={(event) =>
                  updateFilters({ query: event.target.value })
                }
                placeholder="Título, tema o autor…"
                autoComplete="off"
                className="h-12 w-full rounded-xl border border-line bg-paper pr-4 pl-11 text-[0.95rem] text-ink placeholder:text-muted/80 focus:border-accent focus:outline-none"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">
              Ordenar por
            </span>
            <select
              value={sort}
              onChange={(event) => {
                const next = event.target.value;
                if (isPostSort(next)) updateFilters({ sort: next });
              }}
              className="h-12 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.95rem] text-ink focus:border-accent focus:outline-none"
            >
              {POST_SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 border-t border-line pt-5">
          <p
            id="filtros-etiqueta"
            className="mb-3 text-sm font-semibold text-ink"
          >
            Filtrar por tema
          </p>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-labelledby="filtros-etiqueta"
          >
            <button
              type="button"
              aria-pressed={activeTag === null}
              onClick={() => updateFilters({ activeTag: null })}
              className="chip min-h-9 cursor-pointer"
            >
              Todos <span className="text-[0.7rem] opacity-75">{total}</span>
            </button>
            {tags.map((tag) => (
              <button
                key={tag.slug}
                type="button"
                aria-pressed={activeTag === tag.slug}
                onClick={() =>
                  updateFilters({
                    activeTag: activeTag === tag.slug ? null : tag.slug,
                  })
                }
                className="chip min-h-9 cursor-pointer"
              >
                {tag.name}{" "}
                <span className="text-[0.7rem] opacity-75">{tag.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" role="status" aria-live="polite">
          {hasFilters
            ? `Mostrando ${results.length} de ${total} artículos.`
            : `${total} artículos publicados.`}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((post) => (
            <PostCard key={post.slug} post={post} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <div className="card flex flex-col items-center px-6 py-14 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
            <SearchIcon className="size-5" />
          </span>
          <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
            No encontramos artículos con esos filtros
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Prueba con otra búsqueda, elige otro tema o vuelve a mostrar todos
            los artículos.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn btn-primary mt-6"
          >
            Ver todos los artículos
          </button>
        </div>
      )}
    </div>
  );
}
