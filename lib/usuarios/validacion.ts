import { z } from "zod";

import { fechaDesdeDia } from "@/lib/usuarios/dias";
import type { BloqueDisponibilidad, Rol } from "@/lib/tipos";

const esquemaRol = z.enum(["admin", "estudiante"]);

const esquemaBloque = z.object({
  dia: z.string().min(1),
  desde: z.string().min(1),
  hasta: z.string().min(1),
});

export type DatosUsuario = {
  nombre: string;
  correo: string;
  telefono: string;
  rol: Rol;
  contrasena: string;
  bloques: BloqueDisponibilidad[];
};

export type ResultadoValidacionUsuario =
  | { ok: true; datos: DatosUsuario }
  | { ok: false; error: string; campos: Record<string, string> };

function leerBloques(
  formData: FormData,
): { ok: true; bloques: BloqueDisponibilidad[] } | { ok: false; error: string } {
  const crudo = String(formData.get("disponibilidad") ?? "[]");
  let lista: unknown;
  try {
    lista = JSON.parse(crudo);
  } catch {
    return { ok: false, error: "Elige un día de la semana." };
  }
  const parsed = z.array(esquemaBloque).safeParse(lista);
  if (!parsed.success) return { ok: false, error: "Elige un día de la semana." };
  const bloques: BloqueDisponibilidad[] = [];
  for (const bloque of parsed.data) {
    const dia = fechaDesdeDia(bloque.dia);
    if (!dia) return { ok: false, error: "Elige un día de la semana." };
    bloques.push({ ...bloque, dia });
  }
  return { ok: true, bloques };
}

export function validarFormularioUsuario(
  formData: FormData,
  modo: "crear" | "editar",
): ResultadoValidacionUsuario {
  const campos: Record<string, string> = {};
  const nombre = String(formData.get("nombre") ?? "").trim();
  const correo = String(formData.get("correo") ?? "").trim();
  const telefono = String(formData.get("telefono") ?? "").trim();
  const rolParsed = esquemaRol.safeParse(String(formData.get("rol") ?? ""));
  const contrasena = String(formData.get("contrasena") ?? "");
  const leidos = leerBloques(formData);

  if (!nombre) campos.nombre = "Escribe el nombre.";
  if (!correo) campos.correo = "Escribe el correo.";
  else if (!correo.includes("@")) campos.correo = "Escribe un correo válido.";
  if (!telefono) campos.telefono = "Escribe el teléfono.";
  if (!rolParsed.success) campos.rol = "Elige un perfil.";
  if (modo === "crear" && contrasena.length < 8) {
    campos.contrasena = "La contraseña debe tener al menos 8 caracteres.";
  }
  if (!leidos.ok) campos.disponibilidad = leidos.error;

  if (Object.keys(campos).length > 0) {
    const primero = Object.values(campos)[0] ?? "Revisa los campos.";
    return { ok: false, error: primero, campos };
  }

  return {
    ok: true,
    datos: {
      nombre,
      correo,
      telefono,
      rol: rolParsed.success ? rolParsed.data : "estudiante",
      contrasena,
      bloques: leidos.ok ? leidos.bloques : [],
    },
  };
}
