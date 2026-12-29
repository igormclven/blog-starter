import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AuthorAvatar } from "@/components/author-avatar";
import { JsonLd } from "@/components/json-ld";
import { PostCard } from "@/components/post-card";
import { AUTHORS } from "@/lib/authors";
import { getAuthorData } from "@/lib/posts";
import { authorHref } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

interface AuthorPageProps {
  params: Promise<{ autor: string }>;
}

export function generateStaticParams() {
  return AUTHORS.map((author) => ({ autor: author.slug }));
}

export async function generateMetadata({
  params,
}: AuthorPageProps): Promise<Metadata> {
  const { autor } = await params;
  const data = getAuthorData(autor);
  if (!data)
    return {
      title: "Autor no encontrado",
      robots: { index: false, follow: false },
    };
  return staticPageMetadata({
    title: data.author.name,
    description: data.author.bio,
    path: authorHref(data.author.slug),
    variant: "pliegues",
  });
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { autor } = await params;
  const data = getAuthorData(autor);
  if (!data) notFound();

  const { author, posts } = data;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: author.name,
    description: author.bio,
    url: absoluteUrl(authorHref(author.slug)),
    memberOf: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <div className="site-shell py-14 md:py-20">
      <header className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:p-9">
        <AuthorAvatar initials={author.initials} name={author.name} size="lg" />
        <div>
          <p className="eyebrow">Autoría</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl">
            {author.name}
          </h1>
          <p className="mt-1.5 text-sm font-semibold text-accent-strong">
            {author.role}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {author.bio}
          </p>
          <p className="mt-4 text-sm text-muted">
            {posts.length}{" "}
            {posts.length === 1 ? "artículo publicado" : "artículos publicados"}
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} headingLevel="h2" />
        ))}
      </div>

      <JsonLd data={personJsonLd} />
    </div>
  );
}
