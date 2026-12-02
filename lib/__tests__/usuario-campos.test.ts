import { describe, expect, it } from "vitest";

import { validarFormularioUsuario } from "@/lib/usuarios/validacion";

function datos(parcial: Record<string, string> = {}) {
  const form = new FormData();
  form.set("nombre", parcial.nombre ?? "Ana");
  form.set("correo", parcial.correo ?? "ana@example.com");
  form.set("telefono", parcial.telefono ?? "0999999999");
  form.set("rol", parcial.rol ?? "estudiante");
  form.set("contrasena", parcial.contrasena ?? "secreto12");
  form.set("disponibilidad", parcial.disponibilidad ?? "[]");
  return form;
}

describe("validarFormularioUsuario", () => {
  it("marca el correo y no el nombre si solo falta el correo", () => {
    const resultado = validarFormularioUsuario(
      datos({ correo: "" }),
      "crear",
    );
    expect(resultado.ok).toBe(false);
    if (resultado.ok) return;
    expect(resultado.campos.correo).toBe("Escribe el correo.");
    expect(resultado.campos.nombre).toBeUndefined();
  });

  it("marca la contraseña si es corta al crear", () => {
    const resultado = validarFormularioUsuario(
      datos({ contrasena: "corta" }),
      "crear",
    );
    expect(resultado.ok).toBe(false);
    if (resultado.ok) return;
    expect(resultado.campos.contrasena).toBe(
      "La contraseña debe tener al menos 8 caracteres.",
    );
  });

  it("no exige contraseña al editar", () => {
    const resultado = validarFormularioUsuario(
      datos({ contrasena: "" }),
      "editar",
    );
    expect(resultado.ok).toBe(true);
  });
});
