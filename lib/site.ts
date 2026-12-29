import { ogImageUrl } from "@/lib/routes";

export const SITE_NAME = "Blog Starter";
export const SITE_TAGLINE = "Ideas claras para publicar mejor";
export const SITE_DESCRIPTION =
  "Plantilla de blog estática con Next.js 16, MDX tipado, Tailwind CSS 4 y una guía completa en español.";
export const SITE_LOCALE = "es_ES";
export const SITE_LANGUAGE = "es";
export const DEFAULT_SITE_URL = "https://blog-starter-eight-tau.vercel.app";

export interface SiteUrlSources {
  explicit?: string | undefined;
  vercel?: string | undefined;
}

export function normalizeSiteUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password || url.search || url.hash) return null;
    if (url.pathname !== "/" && url.pathname !== "") return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function resolveSiteUrl(sources: SiteUrlSources = {}): string {
  const explicit =
    "explicit" in sources ? sources.explicit : process.env.NEXT_PUBLIC_SITE_URL;
  const vercel =
    "vercel" in sources
      ? sources.vercel
      : process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return (
    normalizeSiteUrl(explicit) ?? normalizeSiteUrl(vercel) ?? DEFAULT_SITE_URL
  );
}

export function getSiteUrl(): string {
  return resolveSiteUrl();
}

export function absoluteUrl(path: string, base: string = getSiteUrl()): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, `${base}/`).toString();
}

export interface OgImageMetadata {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: "image/png";
}

export function ogImageMetadata(options: {
  title: string;
  description?: string;
  variant?: string;
  alt?: string;
}): OgImageMetadata {
  return {
    url: ogImageUrl(options),
    width: 1200,
    height: 630,
    alt: options.alt ?? `Portada de ${SITE_NAME}: ${options.title}`,
    type: "image/png",
  };
}

export const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/articulos", label: "Artículos" },
  { href: "/etiquetas", label: "Temas" },
  { href: "/guia", label: "Guía" },
  { href: "/laboratorio", label: "Laboratorio" },
] as const;
