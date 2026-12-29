import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { THEME_STORAGE_KEY, ThemeToggle } from "@/components/theme-toggle";

function mockMatchMedia(matches: boolean) {
  const listeners: Array<() => void> = [];
  const media = {
    matches,
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addEventListener: (_event: string, listener: () => void) =>
      listeners.push(listener),
    removeEventListener: vi.fn(),
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  };
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockReturnValue(media),
  });
  return { media, listeners };
}

describe("ThemeToggle", () => {
  it("aplica y guarda la preferencia oscura", async () => {
    mockMatchMedia(false);
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const select = screen.getByRole("combobox", {
      name: "Tema de la interfaz",
    });
    await user.selectOptions(select, "dark");

    await waitFor(() => {
      expect(document.documentElement).toHaveClass("dark");
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    await user.selectOptions(select, "light");
    await waitFor(() => {
      expect(document.documentElement).not.toHaveClass("dark");
    });
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("lee la preferencia guardada al montar", async () => {
    mockMatchMedia(false);
    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
    render(<ThemeToggle />);

    await waitFor(() => {
      expect(
        screen.getByRole("combobox", { name: "Tema de la interfaz" }),
      ).toHaveValue("dark");
    });
    expect(document.documentElement).toHaveClass("dark");
  });

  it("con la opción Sistema sigue la preferencia del navegador", async () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "system");
    const { listeners } = mockMatchMedia(true);
    render(<ThemeToggle />);

    await waitFor(() => {
      expect(document.documentElement).toHaveClass("dark");
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(listeners).toHaveLength(1);
  });
});
