import { NextResponse, type NextRequest } from "next/server";

import { isAuthorSlug } from "@/lib/authors";
import manifest from "@/lib/route-manifest.json";
import { isTagSlug } from "@/lib/taxonomy";

const publishedPosts = new Set<string>(manifest.publishedPosts);

export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  if (segments.length !== 2) return NextResponse.next();

  const [section, rawSlug] = segments;
  if (!section || !rawSlug) return NextResponse.next();

  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch {
    slug = rawSlug;
  }

  let exists = false;
  if (section === "articulos") {
    exists = publishedPosts.has(slug);
  } else if (section === "etiquetas") {
    exists = isTagSlug(slug);
  } else if (section === "autores") {
    exists = isAuthorSlug(slug);
  } else {
    return NextResponse.next();
  }

  if (exists) return NextResponse.next();

  return NextResponse.rewrite(new URL("/_not-found", request.url), {
    status: 404,
  });
}

export const config = {
  matcher: ["/articulos/:path+", "/etiquetas/:path+", "/autores/:path+"],
};
