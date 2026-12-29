import Link from "next/link";

import { ArrowRightIcon, TagIcon } from "@/components/icons";
import { getTagOverviews } from "@/lib/posts";
import { tagHref } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  title: "Temas",
  description:
    "Explora los temas de Blog Starter: Next.js, MDX, Tailwind CSS, accesibilidad, rendimiento, pruebas y SEO.",
  path: "/etiquetas",
  variant: "ondas",
});

export default function EtiquetasPage() {
  const tags = getTagOverviews();

  return (
    <div className="site-shell py-14 md:py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Temas</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-ink sm:text-6xl">
          Explora por tema
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Cada etiqueta tiene su propia página estática, con descripción y todos
          los artículos que la usan. Son pocas y concretas para que encontrar lo
          que buscas sea rápido.
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tags.map(({ tag, count, posts }) => (
          <article key={tag.slug} className="card flex flex-col p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">
                <TagIcon className="size-5" />
              </span>
              <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-muted">
                {count} {count === 1 ? "artículo" : "artículos"}
              </span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
              {tag.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {tag.description}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {posts.slice(0, 2).map((post) => (
                <li key={post.slug} className="line-clamp-1 text-ink-soft">
                  · {post.title}
                </li>
              ))}
            </ul>
            <Link
              href={tagHref(tag.slug)}
              className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
            >
              Ver artículos de {tag.name}
              <ArrowRightIcon className="size-4" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
