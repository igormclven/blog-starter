import type { PostSummary } from "@/lib/types";

export type PostSort = "recientes" | "antiguos" | "lectura";

export const POST_SORTS: readonly { value: PostSort; label: string }[] = [
  { value: "recientes", label: "Más recientes" },
  { value: "antiguos", label: "Más antiguos" },
  { value: "lectura", label: "Lectura más breve" },
];

export interface PostFilters {
  query?: string;
  tag?: string | null;
  sort?: PostSort;
}

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function isPostSort(
  value: string | null | undefined,
): value is PostSort {
  return value === "recientes" || value === "antiguos" || value === "lectura";
}

export function filterPosts(
  posts: readonly PostSummary[],
  filters: PostFilters = {},
): PostSummary[] {
  const queryTokens = normalizeText(filters.query ?? "")
    .split(/\s+/)
    .filter(Boolean);
  const activeTag = filters.tag ?? null;

  const filtered = posts.filter((post) => {
    if (activeTag && !post.tags.some((tag) => tag.slug === activeTag))
      return false;
    if (queryTokens.length === 0) return true;

    const haystack = normalizeText(
      [
        post.title,
        post.description,
        post.author.name,
        ...post.tags.flatMap((tag) => [tag.name, tag.slug]),
      ].join(" "),
    );
    return queryTokens.every((token) => haystack.includes(token));
  });

  const sorted = [...filtered];
  switch (filters.sort ?? "recientes") {
    case "antiguos":
      sorted.sort(
        (a, b) =>
          a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "es"),
      );
      break;
    case "lectura":
      sorted.sort(
        (a, b) =>
          a.readingTime - b.readingTime ||
          b.date.localeCompare(a.date) ||
          a.title.localeCompare(b.title, "es"),
      );
      break;
    default:
      sorted.sort(
        (a, b) =>
          b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "es"),
      );
  }
  return sorted;
}
