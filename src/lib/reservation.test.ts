import { describe, expect, it } from "vitest";
import { findConflict, fitsOpeningHours } from "./reservation";

const bookings = [
  { start: 8, end: 10, title: "Aula" },
  { start: 13, end: 15, title: "Prova" },
];

describe("findConflict", () => {
  it("aceita pedido encostado no fim de uma reserva e no início da próxima", () => {
    expect(findConflict({ start: 10, end: 13 }, bookings)).toBeUndefined();
  });

  it.each([
    ["avança sobre o início", { start: 12, end: 14 }],
    ["começa antes do fim", { start: 14, end: 16 }],
    ["fica dentro", { start: 13, end: 14 }],
    ["cobre tudo", { start: 12, end: 16 }],
  ])("devolve a reserva quando o pedido %s", (_, request) => {
    expect(findConflict(request, bookings)?.title).toBe("Prova");
  });
});

describe("fitsOpeningHours", () => {
  const room = { start: 8, end: 18 };

  it("aceita do horário de abrir até o de fechar", () => {
    expect(fitsOpeningHours({ start: 8, end: 18 }, room)).toBe(true);
  });

  it("recusa antes de abrir ou depois de fechar", () => {
    expect(fitsOpeningHours({ start: 7, end: 9 }, room)).toBe(false);
    expect(fitsOpeningHours({ start: 17, end: 19 }, room)).toBe(false);
  });
});
