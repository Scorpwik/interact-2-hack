import { describe, expect, it } from "vitest";

import { textoBienvenida } from "@/lib/usuarios/bienvenida";

describe("textoBienvenida", () => {
  it("incluye el nombre, el correo y la contraseña", () => {
    const mensaje = textoBienvenida({
      nombre: "Ana Torres",
      correo: "ana@example.com",
      contrasena: "clave-demo",
      origen: "http://localhost:3000/",
    });
    expect(mensaje.asunto).toBe("Tu cuenta en Señal de Turno");
    expect(mensaje.texto).toContain("Hola Ana Torres.");
    expect(mensaje.texto).toContain("Correo: ana@example.com");
    expect(mensaje.texto).toContain("Contraseña: clave-demo");
    expect(mensaje.texto).toContain("http://localhost:3000/login");
    expect(mensaje.texto).not.toContain("!");
  });
});
