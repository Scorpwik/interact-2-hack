export function textoBienvenida(datos: {
  nombre: string;
  correo: string;
  contrasena: string;
  origen: string;
}): { asunto: string; texto: string } {
  const nombre = datos.nombre.trim() || "hola";
  const origen = datos.origen.replace(/\/$/, "");
  return {
    asunto: "Tu cuenta en Señal de Turno",
    texto: [
      `Hola ${nombre}.`,
      "",
      "Ya tienes cuenta en Señal de Turno, la herramienta de staff del Interact2Hack.",
      "",
      `Correo: ${datos.correo}`,
      `Contraseña: ${datos.contrasena}`,
      "",
      `Entra en ${origen}/login con esos datos.`,
      "Puedes cambiar la contraseña desde tu perfil.",
    ].join("\n"),
  };
}
