import {
  ArticleExplorer,
  type ExplorerTag,
} from "@/components/article-explorer";
import { getPostSummaries, getTagOverviews } from "@/lib/posts";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  title: "Artículos",
  description:
    "Todos los artículos de Blog Starter: guías prácticas sobre Next.js 16, MDX tipado, Tailwind CSS 4, accesibilidad, SEO y pruebas.",
  path: "/articulos",
  variant: "trama",
});

export default function ArticulosPage() {
  const posts = getPostSummaries();
  const tags: ExplorerTag[] = getTagOverviews().map(({ tag, count }) => ({
    slug: tag.slug,
    name: tag.name,
    count,
  }));

  return (
    <div className="site-shell py-14 md:py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Archivo</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-ink sm:text-6xl">
          Todos los artículos
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Busca por título, tema o autor, filtra por etiqueta y ordena la lista.
          Los filtros se guardan en la URL para que puedas compartir un
          resultado concreto.
        </p>
      </header>

      <div className="mt-10">
        <ArticleExplorer posts={posts} tags={tags} />
      </div>
    </div>
  );
}
