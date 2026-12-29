"use client";

import { useActionState } from "react";

import { renovarSello } from "@/app/laboratorio/actions";
import { INITIAL_LAB_ACTION_STATE } from "@/lib/lab";

export function RenewSealForm() {
  const [state, formAction, pending] = useActionState(
    renovarSello,
    INITIAL_LAB_ACTION_STATE,
  );

  return (
    <form action={formAction} className="mt-6">
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "Renovando sello…" : "Renovar sello cacheado"}
      </button>
      <p
        className={`mt-3 min-h-6 text-sm ${
          state.ok ? "text-success" : "text-muted"
        }`}
        role="status"
        aria-live="polite"
      >
        {pending
          ? "Invocando la Server Action y revalidando la etiqueta…"
          : state.message ||
            "La acción ejecuta updateTag('laboratorio') y vuelve a renderizar la ruta."}
      </p>
    </form>
  );
}
