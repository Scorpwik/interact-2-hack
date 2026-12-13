import { describe, expect, it } from "vitest";

import { textoBienvenida } from "@/lib/usuarios/bienvenida";
import {
  escaparHtml,
  plantillaRecuperacion,
} from "@/lib/usuarios/plantillas-correo";

describe("textoBienvenida", () => {
  it("incluye el nombre, el correo, la contraseña y el botón de entrar", () => {
    const mensaje = textoBienvenida({
      nombre: "Ana Torres",
      correo: "ana@example.com",
      contrasena: "clave-demo",
      origen: "http://localhost:3000/",
    });
    expect(mensaje.asunto).toBe("Tu cuenta en Interact2Hack");
    expect(mensaje.texto).toContain("Hola Ana Torres.");
    expect(mensaje.texto).toContain("Correo: ana@example.com");
    expect(mensaje.texto).toContain("Contraseña: clave-demo");
    expect(mensaje.texto).toContain("http://localhost:3000/login");
    expect(mensaje.texto).not.toContain("!");
    expect(mensaje.html).toContain("Entrar a Interact2Hack");
    expect(mensaje.html).not.toContain("Señal de Turno");
    expect(mensaje.html).toContain("http://localhost:3000/login");
    expect(mensaje.html).toContain("Ya tienes cuenta");
    expect(mensaje.html).toContain("cid:logo-interact2hack");
    expect(mensaje.html).not.toContain("¡");
  });

  it("escapa HTML en el nombre y la contraseña", () => {
    const mensaje = textoBienvenida({
      nombre: '<img src=x>',
      correo: "ana@example.com",
      contrasena: "a<b>&c",
      origen: "http://localhost:3000",
    });
    expect(mensaje.html).toContain(escaparHtml("<img src=x>"));
    expect(mensaje.html).toContain(escaparHtml("a<b>&c"));
    expect(mensaje.html).not.toContain("<img src=x>");
  });
});

describe("plantillaRecuperacion", () => {
  it("lleva un botón con el enlace de recuperación", () => {
    const mensaje = plantillaRecuperacion({
      enlace: "https://example.com/recuperar?token=abc",
      origen: "http://localhost:3000",
    });
    expect(mensaje.asunto).toBe("Recuperar contraseña · Interact2Hack");
    expect(mensaje.texto).not.toContain("Señal de Turno");
    expect(mensaje.html).not.toContain("Señal de Turno");
    expect(mensaje.texto).toContain("https://example.com/recuperar?token=abc");
    expect(mensaje.html).toContain("Elegir contraseña nueva");
    expect(mensaje.html).toContain("https://example.com/recuperar?token=abc");
    expect(mensaje.html).toContain("Elige una contraseña nueva");
    expect(mensaje.texto).not.toContain("!");
    expect(mensaje.html).not.toContain("¡");
  });
});
