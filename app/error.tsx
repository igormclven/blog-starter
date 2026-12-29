"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="site-shell flex flex-col items-center py-24 text-center md:py-32">
      <p className="eyebrow">Error inesperado</p>
      <h1 className="mt-4 max-w-2xl font-serif text-4xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl">
        Algo no ha ido bien al cargar esta página
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
        Puedes intentarlo de nuevo. Si el problema continúa, vuelve al inicio y
        navega desde allí.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          Intentar de nuevo
        </button>
        <Link href="/" className="btn btn-secondary">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
