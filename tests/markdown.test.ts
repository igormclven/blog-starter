import { describe, expect, it } from "vitest";

import {
  calculateReadingTime,
  countWords,
  extractTableOfContents,
  toPlainText,
} from "@/lib/markdown";

const SAMPLE = `## Primera sección

Texto con **negrita** y un [enlace](/guia).

\`\`\`md
## Este encabezado está dentro de un bloque de código
\`\`\`

### Subsección con \`código\`

## Primera sección

Texto final.`;

describe("utilidades Markdown", () => {
  it("extrae encabezados de nivel 2 y 3 ignorando bloques de código", () => {
    const toc = extractTableOfContents(SAMPLE);
    expect(toc).toEqual([
      { id: "primera-sección", text: "Primera sección", depth: 2 },
      { id: "subsección-con-código", text: "Subsección con código", depth: 3 },
      { id: "primera-sección-1", text: "Primera sección", depth: 2 },
    ]);
  });

  it("genera slugs únicos para encabezados repetidos", () => {
    const toc = extractTableOfContents(
      "# Uno\n## Tema\n## Tema\n### Tema\n#### Ignorado",
    );
    expect(toc.map((item) => item.id)).toEqual(["tema", "tema-1", "tema-2"]);
  });

  it("produce texto plano sin imports, etiquetas ni marcas Markdown", () => {
    const plain = toPlainText(
      'import { Callout } from "@/components/mdx/callout";\n\nHola **mundo** <Callout>con `código`</Callout> y [enlace](/guia).',
    );
    expect(plain).toBe("Hola mundo con código y enlace.");
    expect(plain).not.toContain("Callout");
  });

  it("cuenta palabras y calcula un tiempo de lectura mínimo de un minuto", () => {
    expect(countWords("Uno dos tres, ¡cuatro!")).toBe(4);
    expect(calculateReadingTime("Texto corto.")).toBe(1);
    expect(
      calculateReadingTime(
        Array.from({ length: 401 }, () => "palabra").join(" "),
      ),
    ).toBe(3);
  });
});
