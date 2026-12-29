import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLeftIcon, SearchIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="site-shell flex flex-col items-center py-24 text-center md:py-32">
      <p className="font-serif text-[clamp(5rem,14vw,9rem)] leading-none font-semibold tracking-[-0.06em] text-accent">
        404
      </p>
      <h1 className="mt-4 font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl">
        Esta página no existe
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
        Puede que el enlace haya cambiado o que el artículo todavía no esté
        publicado. Prueba a buscar en el archivo o vuelve al inicio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/articulos" className="btn btn-primary">
          <SearchIcon className="size-4" />
          Buscar artículos
        </Link>
        <Link href="/" className="btn btn-secondary">
          <ArrowLeftIcon className="size-4" />
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
