"use server";

import { updateTag } from "next/cache";

import type { LabActionState } from "@/lib/lab";

export async function renovarSello(
  _previousState: LabActionState,
  _formData: FormData,
): Promise<LabActionState> {
  updateTag("laboratorio");
  return {
    ok: true,
    message:
      "Sello renovado: la etiqueta «laboratorio» se ha invalidado con updateTag().",
  };
}
