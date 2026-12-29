import Link from "next/link";

import { RssIcon } from "@/components/icons";
import { NAV_ITEMS, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="site-shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl font-semibold tracking-[-0.02em] text-ink">
            {SITE_NAME}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {SITE_DESCRIPTION}
          </p>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">
            Explorar
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink-soft underline-offset-4 hover:text-accent hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">
            Sindicación
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="/feed.xml"
                className="inline-flex items-center gap-2 text-ink-soft underline-offset-4 hover:text-accent hover:underline"
              >
                <RssIcon className="size-4" />
                RSS de los artículos
              </a>
            </li>
            <li>
              <Link
                href="/etiquetas"
                className="text-ink-soft underline-offset-4 hover:text-accent hover:underline"
              >
                Todos los temas
              </Link>
            </li>
            <li>
              <Link
                href="/laboratorio"
                className="text-ink-soft underline-offset-4 hover:text-accent hover:underline"
              >
                Laboratorio de Next.js 16
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="site-shell flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_NAME}. Plantilla publicada bajo licencia MIT.</p>
          <p>Hecho con Next.js 16, MDX tipado y Tailwind CSS 4.</p>
        </div>
      </div>
    </footer>
  );
}
