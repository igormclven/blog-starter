import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import {
  ArticleExplorer,
  type ExplorerTag,
} from "@/components/article-explorer";
import { POSTS } from "./fixtures";

const TAGS: ExplorerTag[] = [
  { slug: "nextjs", name: "Next.js", count: 1 },
  { slug: "mdx", name: "MDX", count: 1 },
  { slug: "pruebas", name: "Pruebas", count: 2 },
];

function renderExplorer() {
  return render(<ArticleExplorer posts={POSTS} tags={TAGS} />);
}

beforeEach(() => {
  window.history.replaceState(null, "", "/articulos");
});

describe("ArticleExplorer", () => {
  it("muestra todos los artículos y el recuento inicial", () => {
    renderExplorer();
    expect(screen.getByRole("status")).toHaveTextContent(
      "3 artículos publicados.",
    );
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });

  it("busca sin acentos, actualiza el estado y sincroniza la URL", async () => {
    const user = userEvent.setup();
    renderExplorer();

    await user.type(screen.getByLabelText("Buscar artículos"), "accesibilidad");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(
      screen.getByRole("link", { name: /Componentes accesibles/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Mostrando 1 de 3 artículos.",
    );
    expect(window.location.search).toBe("?q=accesibilidad");
  });

  it("filtra por etiqueta, muestra el estado vacío y permite limpiar", async () => {
    const user = userEvent.setup();
    renderExplorer();

    await user.click(screen.getByRole("button", { name: /Pruebas/ }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(window.location.search).toBe("?etiqueta=pruebas");

    await user.type(screen.getByLabelText("Buscar artículos"), "zzzz");
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(
      screen.getByRole("heading", {
        name: "No encontramos artículos con esos filtros",
      }),
    ).toBeInTheDocument();
    expect(window.location.search).toBe("?q=zzzz&etiqueta=pruebas");

    await user.click(
      screen.getByRole("button", { name: "Ver todos los artículos" }),
    );
    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(window.location.search).toBe("");
    expect(screen.getByLabelText("Buscar artículos")).toHaveValue("");
  });

  it("ordena por lectura más breve y refleja el orden en la URL", async () => {
    const user = userEvent.setup();
    renderExplorer();

    await user.selectOptions(screen.getByLabelText("Ordenar por"), "lectura");
    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect(headings).toEqual([
      "Contenido tipado con MDX",
      "Pruebas de extremo a extremo",
      "Componentes accesibles en Next.js",
    ]);
    expect(window.location.search).toBe("?orden=lectura");
  });

  it("lee los filtros iniciales desde la URL", async () => {
    window.history.replaceState(null, "", "/articulos?etiqueta=mdx&q=tipado");
    renderExplorer();

    await waitFor(() => {
      expect(screen.getAllByRole("article")).toHaveLength(1);
    });
    const article = screen.getByRole("article");
    expect(
      within(article).getByText("Contenido tipado con MDX"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /MDX/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Mostrando 1 de 3 artículos.",
    );
  });
});
