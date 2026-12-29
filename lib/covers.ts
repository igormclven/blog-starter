export const COVER_VARIANTS = [
  "aurora",
  "trama",
  "ondas",
  "constelacion",
  "bloques",
  "horizonte",
  "pliegues",
] as const;

export type CoverVariant = (typeof COVER_VARIANTS)[number];

export const COVERS: Record<CoverVariant, { name: string; accent: string }> = {
  aurora: { name: "Aurora", accent: "#2f5bea" },
  trama: { name: "Trama", accent: "#c65a2e" },
  ondas: { name: "Ondas", accent: "#147d74" },
  constelacion: { name: "Constelación", accent: "#6b4fc8" },
  bloques: { name: "Bloques", accent: "#b8325a" },
  horizonte: { name: "Horizonte", accent: "#b17a12" },
  pliegues: { name: "Pliegues", accent: "#1f7a4d" },
};
