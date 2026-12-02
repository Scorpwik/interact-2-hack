import { describe, expect, it } from "vitest";

import { validarTareaNueva } from "@/lib/tareas/validacion";

function form(vence: string) {
  const datos = new FormData();
  datos.set("nombre", "Sala 3");
  datos.set("descripcion", "");
  datos.set("vence", vence);
  datos.set("lugar", "Sala 3");
  datos.append("pasos", "Llevar cables");
  return datos;
}

describe("validarTareaNueva", () => {
  it("rechaza una fecha de vencimiento que ya pasó", () => {
    const resultado = validarTareaNueva(form("2020-01-01T10:00"));
    expect(resultado.ok).toBe(false);
    if (!resultado.ok) {
      expect(resultado.errores.vence).toBe("Elige una fecha y hora futuras.");
    }
  });
});
