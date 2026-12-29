import { describe, expect, it } from "vitest";

import {
  dateKeyToIso,
  formatDateKey,
  isAfterToday,
  isValidDateKey,
  parseDateKey,
  todayDateKey,
} from "@/lib/dates";

describe("fechas editoriales", () => {
  it("interpreta claves AAAA-MM-DD en UTC", () => {
    const date = parseDateKey("2026-12-18");
    expect(date?.toISOString()).toBe("2026-12-18T00:00:00.000Z");
    expect(dateKeyToIso("2026-12-18")).toBe("2026-12-18T00:00:00.000Z");
  });

  it("rechaza fechas imposibles y formatos incorrectos", () => {
    expect(parseDateKey("2026-02-30")).toBeNull();
    expect(parseDateKey("2026-13-01")).toBeNull();
    expect(parseDateKey("18/12/2026")).toBeNull();
    expect(isValidDateKey("2024-02-29")).toBe(true);
  });

  it("formatea en español sin depender de la zona horaria local", () => {
    expect(formatDateKey("2026-12-18")).toBe("18 de diciembre de 2026");
    expect(formatDateKey("2026-12-18", "short")).toContain("2026");
    expect(formatDateKey("fecha-inválida")).toBe("fecha-inválida");
  });

  it("calcula el día actual en UTC y detecta fechas futuras", () => {
    const now = new Date("2026-12-29T23:30:00-05:00");
    expect(todayDateKey(now)).toBe("2026-12-30");
    expect(isAfterToday("2026-12-31", now)).toBe(true);
    expect(isAfterToday("2026-12-30", now)).toBe(false);
    expect(isAfterToday("2026-12-29", now)).toBe(false);
  });

  it("lanza un error claro al convertir una fecha inválida a ISO", () => {
    expect(() => dateKeyToIso("no-es-fecha")).toThrow("Fecha no válida");
  });
});
