import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeftIcon } from "@/components/icons";
import { PostCard } from "@/components/post-card";
import { getTagData, getTagOverviews } from "@/lib/posts";
import { tagHref } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo";

interface TagPageProps {
  params: Promise<{ etiqueta: string }>;
}

export function generateStaticParams() {
  return getTagOverviews().map(({ tag }) => ({ etiqueta: tag.slug }));
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { etiqueta } = await params;
  const data = getTagData(etiqueta);
  if (!data)
    return {
      title: "Tema no encontrado",
      robots: { index: false, follow: false },
    };
  return staticPageMetadata({
    title: `Tema: ${data.tag.name}`,
    description: `${data.tag.description} ${data.count} ${data.count === 1 ? "artículo" : "artículos"} en Blog Starter.`,
    path: tagHref(data.tag.slug),
    variant: "ondas",
  });
}

export default async function TagPage({ params }: TagPageProps) {
  const { etiqueta } = await params;
  const data = getTagData(etiqueta);
  if (!data) notFound();

  const allTags = getTagOverviews();
  const { tag, posts, count } = data;

  return (
    <div className="site-shell py-14 md:py-20">
      <Link
        href="/etiquetas"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-accent"
      >
        <ArrowLeftIcon className="size-4" />
        Todos los temas
      </Link>

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Tema</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-ink sm:text-6xl">
          {tag.name}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          {tag.description}
        </p>
        <p className="mt-4 text-sm font-medium text-muted">
          {count} {count === 1 ? "artículo publicado" : "artículos publicados"}
        </p>
      </header>

      <nav aria-label="Otros temas" className="mt-8 flex flex-wrap gap-2">
        {allTags.map(({ tag: otherTag, count: otherCount }) => (
          <Link
            key={otherTag.slug}
            href={tagHref(otherTag.slug)}
            aria-current={otherTag.slug === tag.slug ? "page" : undefined}
            className="chip min-h-9"
            data-active={otherTag.slug === tag.slug ? "true" : undefined}
          >
            {otherTag.name}{" "}
            <span className="text-[0.7rem] opacity-75">{otherCount}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} headingLevel="h2" />
        ))}
      </div>
    </div>
  );
}
