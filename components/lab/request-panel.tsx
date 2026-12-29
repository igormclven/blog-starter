import { connection } from "next/server";

import { formatLabTimestamp } from "@/lib/lab";

export function RequestPanelSkeleton() {
  return (
    <div
      className="surface-panel min-w-0 overflow-hidden p-6"
      aria-hidden="true"
    >
      <div className="skeleton-line h-4 w-28" />
      <div className="skeleton-line mt-5 h-8 w-44" />
      <div className="skeleton-line mt-4 h-4 w-full" />
      <div className="skeleton-line mt-2 h-4 w-2/3" />
    </div>
  );
}

export async function RequestPanel() {
  await connection();
  const requestId = crypto.randomUUID();
  const renderedAt = new Date().toISOString();

  return (
    <section
      className="surface-panel flex h-full min-w-0 flex-col overflow-hidden p-6"
      aria-labelledby="panel-peticion"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="panel-peticion"
          className="text-sm font-bold tracking-wide text-ink uppercase"
        >
          Por petición
        </h2>
        <span className="rounded-full border border-success/40 bg-success/10 px-2.5 py-0.5 text-[0.7rem] font-bold tracking-wide text-success uppercase">
          Dinámico
        </span>
      </div>
      <p className="mt-4 font-mono text-2xl font-semibold tracking-tight text-ink">
        {renderedAt.slice(11, 19)}{" "}
        <span className="text-base font-normal text-muted">UTC</span>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Este panel cambia en cada petición porque espera a{" "}
        <code>connection()</code> dentro de un límite{" "}
        <code>&lt;Suspense&gt;</code>. El resto de la página puede
        prerenderizarse.
      </p>
      <dl className="mt-auto space-y-1.5 border-t border-line pt-4 font-mono text-xs text-muted">
        <div className="flex justify-between gap-4">
          <dt>Hora completa</dt>
          <dd className="text-right text-ink-soft">
            {formatLabTimestamp(renderedAt)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>ID de petición</dt>
          <dd
            className="min-w-0 text-right break-all text-ink-soft"
            data-testid="request-id"
          >
            {requestId}
          </dd>
        </div>
      </dl>
    </section>
  );
}
