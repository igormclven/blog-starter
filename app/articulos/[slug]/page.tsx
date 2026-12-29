import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AuthorAvatar } from "@/components/author-avatar";
import { ArrowLeftIcon, ArrowRightIcon, ClockIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PostCard, StatusBadge } from "@/components/post-card";
import { PostCover } from "@/components/post-cover";
import { ReadingProgress } from "@/components/reading-progress";
import { TableOfContents } from "@/components/table-of-contents";
import { dateKeyToIso, formatDateKey } from "@/lib/dates";
import {
  getAdjacentPosts,
  getPostBySlug,
  getPostSummaries,
  getRelated,
} from "@/lib/posts";
import { articleHref, authorHref, tagHref } from "@/lib/routes";
import {
  ogImageMetadata,
  SITE_LOCALE,
  SITE_NAME,
  absoluteUrl,
} from "@/lib/site";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPostSummaries().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "Artículo no encontrado",
      robots: { index: false, follow: false },
    };
  }

  const canonical = articleHref(post.slug);
  const image = ogImageMetadata({
    title: post.title,
    description: post.description,
    variant: post.cover,
    alt: `Portada del artículo «${post.title}»`,
  });

  return {
    title: post.title,
    description: post.description,
    authors: [
      {
        name: post.author.name,
        url: absoluteUrl(authorHref(post.author.slug)),
      },
    ],
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: SITE_LOCALE,
      url: canonical,
      siteName: SITE_NAME,
      title: post.title,
      description: post.description,
      publishedTime: dateKeyToIso(post.date),
      modifiedTime: dateKeyToIso(post.updatedAt ?? post.date),
      authors: [absoluteUrl(authorHref(post.author.slug))],
      tags: post.tags.map((tag) => tag.name),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image.url],
    },
    ...(post.status !== "published"
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelated(post.slug, 3);
  const { previous, next } = getAdjacentPosts(post.slug);
  const { MdxContent } = post;
  const canonical = absoluteUrl(articleHref(post.slug));
  const ogImage = ogImageMetadata({
    title: post.title,
    description: post.description,
    variant: post.cover,
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    inLanguage: "es",
    datePublished: dateKeyToIso(post.date),
    dateModified: dateKeyToIso(post.updatedAt ?? post.date),
    wordCount: post.wordCount,
    timeRequired: `PT${post.readingTime}M`,
    keywords: post.tags.map((tag) => tag.name).join(", "),
    articleSection: post.tags[0]?.name,
    image: [absoluteUrl(ogImage.url)],
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    author: {
      "@type": "Organization",
      name: post.author.name,
      url: absoluteUrl(authorHref(post.author.slug)),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Artículos",
        item: absoluteUrl("/articulos"),
      },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <article>
        <div className="site-shell pt-10 md:pt-14">
          <nav aria-label="Migas de pan" className="mb-8 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent hover:underline">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/articulos"
                  className="hover:text-accent hover:underline"
                >
                  Artículos
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="line-clamp-1 text-ink-soft">
                {post.title}
              </li>
            </ol>
          </nav>

          <header className="mx-auto max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {post.tags.map((tag) => (
                <Link key={tag.slug} href={tagHref(tag.slug)} className="chip">
                  {tag.name}
                </Link>
              ))}
              <StatusBadge status={post.status} />
            </div>
            <h1 className="mt-5 font-serif text-[clamp(2.35rem,5.2vw,4.3rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-balance text-ink">
              {post.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {post.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-muted">
              <Link
                href={authorHref(post.author.slug)}
                className="inline-flex items-center gap-2.5 font-semibold text-ink hover:text-accent"
              >
                <AuthorAvatar
                  initials={post.author.initials}
                  name={post.author.name}
                  size="sm"
                />
                {post.author.name}
              </Link>
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-line sm:block"
              />
              <span>
                Publicado el{" "}
                <time
                  dateTime={post.date}
                  className="font-medium text-ink-soft"
                >
                  {formatDateKey(post.date)}
                </time>
              </span>
              {post.updatedAt && (
                <span>
                  Actualizado el{" "}
                  <time
                    dateTime={post.updatedAt}
                    className="font-medium text-ink-soft"
                  >
                    {formatDateKey(post.updatedAt)}
                  </time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="size-4" />
                {post.readingTime} min de lectura
              </span>
            </div>
          </header>

          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[1.75rem] border border-line shadow-soft">
            <PostCover variant={post.cover} />
          </div>
        </div>

        <div className="site-shell mt-10 md:mt-14">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,46rem)_15rem] lg:justify-center lg:gap-14">
            <div className="min-w-0">
              <TableOfContents items={post.toc} variant="mobile" />
              <div className="prose-article">
                <MdxContent />
              </div>

              <aside className="surface-panel mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
                <AuthorAvatar
                  initials={post.author.initials}
                  name={post.author.name}
                  size="lg"
                />
                <div>
                  <h2 className="text-xs font-bold tracking-[0.14em] text-muted uppercase">
                    Sobre la autoría
                  </h2>
                  <p className="mt-1 font-serif text-2xl font-semibold text-ink">
                    {post.author.name}
                  </p>
                  <p className="text-sm font-medium text-accent-strong">
                    {post.author.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {post.author.bio}
                  </p>
                  <Link
                    href={authorHref(post.author.slug)}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
                  >
                    Ver todos sus artículos
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
              </aside>

              {(previous || next) && (
                <nav
                  aria-label="Navegación entre artículos"
                  className="mt-10 grid gap-4 sm:grid-cols-2"
                >
                  {previous ? (
                    <Link
                      href={articleHref(previous.slug)}
                      className="surface-panel group flex flex-col gap-1.5 p-5 transition hover:border-accent/50"
                      rel="prev"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-muted uppercase">
                        <ArrowLeftIcon className="size-3.5" />
                        Artículo anterior
                      </span>
                      <span className="font-serif text-xl leading-snug font-semibold text-ink group-hover:text-accent-strong">
                        {previous.title}
                      </span>
                    </Link>
                  ) : (
                    <span aria-hidden="true" className="hidden sm:block" />
                  )}
                  {next && (
                    <Link
                      href={articleHref(next.slug)}
                      className="surface-panel group flex flex-col gap-1.5 p-5 text-right transition hover:border-accent/50"
                      rel="next"
                    >
                      <span className="inline-flex items-center justify-end gap-1.5 text-xs font-bold tracking-wide text-muted uppercase">
                        Siguiente artículo
                        <ArrowRightIcon className="size-3.5" />
                      </span>
                      <span className="font-serif text-xl leading-snug font-semibold text-ink group-hover:text-accent-strong">
                        {next.title}
                      </span>
                    </Link>
                  )}
                </nav>
              )}
            </div>

            <div className="hidden lg:block">
              <TableOfContents items={post.toc} variant="desktop" />
            </div>
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <Link
              href="/articulos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
            >
              <ArrowLeftIcon className="size-4" />
              Volver a todos los artículos
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section
          className="site-shell pt-20"
          aria-labelledby="relacionados-titulo"
        >
          <p className="eyebrow">Sigue leyendo</p>
          <h2
            id="relacionados-titulo"
            className="mt-3 mb-8 font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl"
          >
            También te puede interesar
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedPost) => (
              <PostCard
                key={relatedPost.slug}
                post={relatedPost}
                headingLevel="h3"
              />
            ))}
          </div>
        </section>
      )}

      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
    </>
  );
}
