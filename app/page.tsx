import Link from "next/link";

import { AuthorAvatar } from "@/components/author-avatar";
import {
  ArrowRightIcon,
  ClockIcon,
  RssIcon,
  SparkIcon,
  TagIcon,
} from "@/components/icons";
import { PostCard } from "@/components/post-card";
import { PostCover } from "@/components/post-cover";
import { formatDateKey } from "@/lib/dates";
import { getFeaturedPost, getLatestPosts, getTagOverviews } from "@/lib/posts";
import { articleHref, tagHref } from "@/lib/routes";

const PILLARS = [
  {
    title: "Contenido tipado",
    description:
      "Cada artículo es un archivo MDX validado con Zod. Los errores de frontmatter aparecen en el build, no en producción.",
  },
  {
    title: "Rápido por defecto",
    description:
      "Páginas estáticas, fuentes locales y poco JavaScript en el cliente. Sin bases de datos ni servicios externos.",
  },
  {
    title: "SEO completo",
    description:
      "Canonical, Open Graph generado en el build, JSON-LD, sitemap, robots y RSS incluidos desde el primer día.",
  },
  {
    title: "Accesible y probado",
    description:
      "Tema claro y oscuro, navegación por teclado, axe-core en cada ruta y pruebas de extremo a extremo.",
  },
];

export default function HomePage() {
  const featured = getFeaturedPost();
  const latest = getLatestPosts()
    .filter((post) => post.slug !== featured?.slug)
    .slice(0, 6);
  const tags = getTagOverviews();
  const totalPosts = getLatestPosts().length;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="hero-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="site-shell relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">Plantilla de blog · Next.js 16</p>
            <h1 className="mt-5 font-serif text-[clamp(2.9rem,6.2vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink">
              Ideas claras para{" "}
              <span className="text-accent italic">publicar mejor</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Un blog estático, editable y documentado en español. Escribe en
              MDX, personaliza el diseño y publica en Vercel sin montar un
              backend.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/articulos" className="btn btn-primary">
                Explorar artículos
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link href="/guia" className="btn btn-secondary">
                Leer la guía
              </Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Artículos
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-ink">
                  {totalPosts}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Backend
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-ink">
                  Cero
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Licencia
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold text-ink">
                  MIT
                </dd>
              </div>
            </dl>
          </div>

          {featured && (
            <div className="relative mx-auto w-full max-w-xl lg:mx-0">
              <div
                className="absolute -inset-3 -rotate-2 rounded-[2rem] border border-line bg-surface-strong/70"
                aria-hidden="true"
              />
              <Link
                href={articleHref(featured.slug)}
                className="card relative block overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-accent/50"
              >
                <PostCover variant={featured.cover} />
                <div className="border-t border-line p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="eyebrow before:hidden">Destacado</span>
                    {featured.tags.map((tag) => (
                      <span key={tag.slug} className="chip">
                        {tag.name}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 font-serif text-2xl leading-tight font-semibold tracking-[-0.015em] text-ink">
                    {featured.title}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted">
                    <span>{formatDateKey(featured.date, "short")}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <ClockIcon className="size-3.5" />
                      {featured.readingTime} min
                    </span>
                    <span>Leer artículo →</span>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>
      </section>

      {featured && (
        <section
          className="site-shell pt-16 md:pt-20"
          aria-labelledby="destacado-titulo"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Para empezar</p>
              <h2
                id="destacado-titulo"
                className="mt-3 font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl"
              >
                Artículo destacado
              </h2>
            </div>
            <Link
              href="/articulos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
            >
              Ver todos los artículos
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <article className="card grid overflow-hidden lg:grid-cols-[1.05fr_1fr]">
            <Link
              href={articleHref(featured.slug)}
              className="block"
              tabIndex={-1}
              aria-hidden="true"
            >
              <PostCover variant={featured.cover} className="h-full min-h-64" />
            </Link>
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <Link
                    key={tag.slug}
                    href={tagHref(tag.slug)}
                    className="chip"
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
              <h3 className="mt-4 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                <Link
                  href={articleHref(featured.slug)}
                  className="decoration-accent/50 underline-offset-4 hover:underline"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {featured.description}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <AuthorAvatar
                  initials={featured.author.initials}
                  name={featured.author.name}
                  size="sm"
                />
                <div className="text-sm">
                  <p className="font-semibold text-ink">
                    {featured.author.name}
                  </p>
                  <p className="text-muted">
                    <time dateTime={featured.date}>
                      {formatDateKey(featured.date)}
                    </time>{" "}
                    · {featured.readingTime} min de lectura
                  </p>
                </div>
              </div>
              <div className="mt-7">
                <Link
                  href={articleHref(featured.slug)}
                  className="btn btn-primary"
                >
                  Leer el artículo
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>
            </div>
          </article>
        </section>
      )}

      {latest.length > 0 && (
        <section className="site-shell pt-20" aria-labelledby="ultimos-titulo">
          <div className="mb-8">
            <p className="eyebrow">Recién publicado</p>
            <h2
              id="ultimos-titulo"
              className="mt-3 font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl"
            >
              Últimos artículos
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={post.slug} post={post} headingLevel="h3" />
            ))}
          </div>
        </section>
      )}

      <section className="site-shell pt-20" aria-labelledby="temas-titulo">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Por temas</p>
            <h2
              id="temas-titulo"
              className="mt-3 font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl"
            >
              Explora por tema
            </h2>
          </div>
          <Link
            href="/etiquetas"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
          >
            Todos los temas
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag.slug}
              href={tagHref(tag.slug)}
              className="surface-panel group flex flex-col gap-3 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">
                  <TagIcon className="size-4.5" />
                </span>
                <span className="text-xs font-semibold text-muted">
                  {count} {count === 1 ? "artículo" : "artículos"}
                </span>
              </span>
              <span className="font-serif text-xl font-semibold text-ink group-hover:text-accent-strong">
                {tag.name}
              </span>
              <span className="text-sm leading-relaxed text-muted">
                {tag.description}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="site-shell pt-20" aria-labelledby="plantilla-titulo">
        <div className="card overflow-hidden p-6 sm:p-9 lg:p-11">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div>
              <p className="eyebrow">Hecho para reutilizar</p>
              <h2
                id="plantilla-titulo"
                className="mt-3 font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl"
              >
                Una base sólida, no una demo vacía
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Cambia la identidad, escribe tus artículos y publica. La guía
                integrada explica cada pieza y el laboratorio enseña una API
                reciente de Next.js 16 sin acoplar el blog.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/guia" className="btn btn-primary">
                  Abrir la guía
                  <ArrowRightIcon className="size-4" />
                </Link>
                <Link href="/laboratorio" className="btn btn-secondary">
                  <SparkIcon className="size-4" />
                  Ver laboratorio
                </Link>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar.title}
                  className="rounded-2xl border border-line bg-paper p-5"
                >
                  <p className="font-serif text-xl font-semibold text-ink">
                    {pillar.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
          <RssIcon className="size-4" />
          ¿Prefieres tu lector? Suscríbete al{" "}
          <a
            href="/feed.xml"
            className="font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
          >
            RSS
          </a>
          .
        </p>
      </section>
    </>
  );
}
