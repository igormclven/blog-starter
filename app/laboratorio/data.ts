import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import type { LabSeal } from "@/lib/lab";

export async function getLabSeal(): Promise<LabSeal> {
  "use cache";
  cacheLife("minutes");
  cacheTag("laboratorio");

  return {
    id: crypto.randomUUID(),
    generatedAt: new Date().toISOString(),
  };
}
