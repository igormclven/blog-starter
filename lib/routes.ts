import type { Route } from "next";

export function articleHref(slug: string): Route {
  return `/articulos/${slug}` as Route;
}

export function tagHref(slug: string): Route {
  return `/etiquetas/${slug}` as Route;
}

export function authorHref(slug: string): Route {
  return `/autores/${slug}` as Route;
}

export function ogImageUrl(options: {
  title: string;
  description?: string;
  variant?: string;
}): string {
  const params = new URLSearchParams({ title: options.title });
  if (options.description) params.set("description", options.description);
  if (options.variant) params.set("variant", options.variant);
  return `/og?${params.toString()}`;
}
