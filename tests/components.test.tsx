import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Callout } from "@/components/mdx/callout";
import { CodeBlock } from "@/components/mdx/code-block";
import { PostCover } from "@/components/post-cover";
import { TableOfContents } from "@/components/table-of-contents";
import { COVER_VARIANTS } from "@/lib/covers";

describe("componentes MDX y editoriales", () => {
  it("renderiza Callout con su título y contenido", () => {
    render(
      <Callout tipo="consejo" titulo="Tu título">
        <p>Contenido del aviso.</p>
      </Callout>,
    );
    const note = screen.getByRole("note", { name: "Tu título" });
    expect(note).toHaveTextContent("Contenido del aviso.");
    expect(note).toHaveClass("border-success/35");
  });

  it("usa la etiqueta por defecto según el tipo de Callout", () => {
    render(<Callout tipo="aviso">Cuidado.</Callout>);
    expect(screen.getByRole("note", { name: "Aviso" })).toBeInTheDocument();
  });

  it("copia el código del bloque y anuncia el resultado", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);
    render(
      <CodeBlock>
        <code>{"const saludo = 'hola';\n"}</code>
      </CodeBlock>,
    );

    await user.click(screen.getByRole("button", { name: "Copiar" }));
    expect(writeText).toHaveBeenCalledWith("const saludo = 'hola';");
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Copiado" }),
      ).toBeInTheDocument();
    });
    expect(screen.getByRole("status")).toHaveTextContent(
      "Código copiado al portapapeles.",
    );
  });

  it("muestra el índice con enlaces a las secciones", () => {
    render(
      <TableOfContents
        items={[
          { id: "intro", text: "Introducción", depth: 2 },
          { id: "detalle", text: "Detalle", depth: 3 },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "Introducción" })).toHaveAttribute(
      "href",
      "#intro",
    );
    expect(screen.getByRole("link", { name: "Introducción" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(screen.getByRole("link", { name: "Detalle" })).toHaveAttribute(
      "href",
      "#detalle",
    );
    expect(screen.getByRole("link", { name: "Detalle" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("dibuja una portada SVG accesible como decorativa para cada variante", () => {
    const { container } = render(
      <div>
        {COVER_VARIANTS.map((variant) => (
          <PostCover key={variant} variant={variant} />
        ))}
      </div>,
    );
    const covers = container.querySelectorAll("[data-cover]");
    expect(covers).toHaveLength(COVER_VARIANTS.length);
    covers.forEach((cover) => {
      expect(cover).toHaveAttribute("aria-hidden", "true");
      expect(cover.querySelector("svg")).not.toBeNull();
    });
  });
});
