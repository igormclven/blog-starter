import { Suspense } from "react";
import Link from "next/link";

import { ArrowLeftIcon, InfoIcon } from "@/components/icons";
import { RenewSealForm } from "@/components/lab/renew-seal-form";
import {
  RequestPanel,
  RequestPanelSkeleton,
} from "@/components/lab/request-panel";
import { getLabSeal } from "@/app/laboratorio/data";
import { formatLabTimestamp } from "@/lib/lab";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  title: "Laboratorio",
  description:
    "Demo aislada de Cache Components en Next.js 16: use cache, cacheLife, cacheTag, Suspense con connection() y una Server Action con updateTag.",
  path: "/laboratorio",
  variant: "constelacion",
});

export default async function LaboratorioPage() {
  const seal = await getLabSeal();

  return (
    <div className="site-shell py-14 md:py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Laboratorio · Aislado</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-ink sm:text-6xl">
          Cache Components en vivo
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Una demo pequeña y autocontenida de tres piezas de Next.js 16: datos
          cacheados con{" "}
          <code className="bg-code-bg rounded px-1.5 py-0.5 font-mono text-[0.85em] text-ink">
            use cache
          </code>
          , contenido dinámico dentro de{" "}
          <code className="bg-code-bg rounded px-1.5 py-0.5 font-mono text-[0.85em] text-ink">
            Suspense
          </code>{" "}
          y una Server Action que invalida la caché por etiqueta.
        </p>
      </header>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <section
          className="surface-panel flex h-full min-w-0 flex-col overflow-hidden p-6"
          aria-labelledby="panel-sello"
        >
          <div className="flex items-center justify-between gap-3">
            <h2
              id="panel-sello"
              className="text-sm font-bold tracking-wide text-ink uppercase"
            >
              Sello cacheado
            </h2>
            <span className="rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 text-[0.7rem] font-bold tracking-wide text-accent-strong uppercase">
              use cache
            </span>
          </div>
          <p className="mt-4 font-mono text-2xl font-semibold tracking-tight text-ink">
            {formatLabTimestamp(seal.generatedAt).slice(0, -4)}{" "}
            <span className="text-base font-normal text-muted">UTC</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Este sello se genera una vez con{" "}
            <code>cacheLife(&quot;minutes&quot;)</code> y se reutiliza entre
            recargas. Solo cambia cuando una acción invalida la etiqueta{" "}
            <code>laboratorio</code>.
          </p>
          <dl className="mt-5 space-y-1.5 border-t border-line pt-4 font-mono text-xs text-muted">
            <div className="flex justify-between gap-4">
              <dt>Generado</dt>
              <dd
                className="text-right text-ink-soft"
                data-testid="cached-seal-time"
              >
                {formatLabTimestamp(seal.generatedAt)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>ID del sello</dt>
              <dd
                className="min-w-0 text-right break-all text-ink-soft"
                data-testid="cached-seal-id"
              >
                {seal.id}
              </dd>
            </div>
          </dl>
          <RenewSealForm />
        </section>

        <Suspense fallback={<RequestPanelSkeleton />}>
          <RequestPanel />
        </Suspense>
      </div>

      <section
        className="mt-12 grid gap-6 lg:grid-cols-2"
        aria-labelledby="como-funciona"
      >
        <div className="card min-w-0 overflow-hidden p-6 sm:p-8">
          <h2
            id="como-funciona"
            className="font-serif text-3xl font-semibold text-ink"
          >
            Qué demuestra cada pieza
          </h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
            <li>
              <strong className="text-ink">Caché explícita:</strong>{" "}
              <code>getLabSeal()</code> usa <code>use cache</code>,{" "}
              <code>cacheLife</code> y <code>cacheTag</code>. El resultado se
              reutiliza y se etiqueta como <code>laboratorio</code>.
            </li>
            <li>
              <strong className="text-ink">Streaming:</strong> el panel derecho
              espera a <code>connection()</code> dentro de un límite{" "}
              <code>Suspense</code>. El resto de la ruta se sirve como shell
              estático y el hueco dinámico se rellena en cada visita.
            </li>
            <li>
              <strong className="text-ink">Read-your-own-writes:</strong> el
              botón ejecuta la Server Action <code>renovarSello</code>, que
              llama a <code>updateTag</code> y provoca un nuevo render con un
              sello distinto en la misma interacción.
            </li>
            <li>
              <strong className="text-ink">Aislamiento:</strong> nada de esto es
              necesario para el blog. Si cambias de estrategia, puedes borrar
              esta carpeta, quitar <code>cacheComponents</code> de{" "}
              <code>next.config.ts</code> y el resto seguirá funcionando.
            </li>
          </ul>
        </div>

        <div className="card min-w-0 overflow-hidden p-6 sm:p-8">
          <h2 className="font-serif text-3xl font-semibold text-ink">
            El código esencial
          </h2>
          <pre
            className="lab-code mt-5 max-w-full"
            tabIndex={0}
            aria-label="Código de ejemplo del sello cacheado"
          >
            <code>{`// app/laboratorio/data.ts
export async function getLabSeal() {
  "use cache";
  cacheLife("minutes");
  cacheTag("laboratorio");
  return { id: crypto.randomUUID(), generatedAt: new Date().toISOString() };
}

// app/laboratorio/actions.ts
"use server";
import { updateTag } from "next/cache";

export async function renovarSello(_estado, _formData) {
  updateTag("laboratorio");
}`}</code>
          </pre>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted">
            <InfoIcon className="mt-0.5 size-4 shrink-0 text-accent" />
            <span>
              La explicación completa, con el orden de renderizado y cómo
              probarlo, está en la{" "}
              <Link
                href="/guia#laboratorio"
                className="font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
              >
                guía de inicio
              </Link>
              .
            </span>
          </p>
        </div>
      </section>

      <div className="mt-10">
        <Link
          href="/articulos"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-current"
        >
          <ArrowLeftIcon className="size-4" />
          Volver a los artículos
        </Link>
      </div>
    </div>
  );
}
