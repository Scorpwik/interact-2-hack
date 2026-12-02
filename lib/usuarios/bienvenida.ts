export function textoBienvenida(datos: {
  nombre: string;
  correo: string;
  contrasena: string;
  origen: string;
}): { asunto: string; texto: string } {
  const nombre = datos.nombre.trim() || "hola";
  const origen = datos.origen.replace(/\/$/, "");
  return {
    asunto: "Tu cuenta en Interact2Hack",
    texto: [
      `Hola ${nombre}.`,
      "",
      "Ya tienes cuenta en Interact2Hack, la herramienta de staff del evento.",
      "",
      `Correo: ${datos.correo}`,
      `Contraseña: ${datos.contrasena}`,
      "",
      `Entra en ${origen}/login con esos datos.`,
      "Puedes cambiar la contraseña desde tu perfil.",
    ].join("\n"),
  };
}
