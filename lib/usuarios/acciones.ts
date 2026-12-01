"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { obtenerPerfilActual, requiereAdmin } from "@/lib/auth/sesion";
import { crearClienteAdmin } from "@/lib/supabase/admin";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { fechaDesdeDia } from "@/lib/usuarios/dias";
import { enviarAccesoAlCrear } from "@/lib/usuarios/correo";
import type { BloqueDisponibilidad, ResultadoAccion, Rol } from "@/lib/tipos";

const esquemaRol = z.enum(["admin", "estudiante"]);

const esquemaBloque = z.object({
  dia: z.string().min(1),
  desde: z.string().min(1),
  hasta: z.string().min(1),
});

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

async function guardarDisponibilidad(
  perfilId: string,
  bloques: BloqueDisponibilidad[],
) {
  const supabase = await crearClienteServidor();
  await supabase.from("disponibilidades").delete().eq("perfil", perfilId);
  if (bloques.length === 0) return;
  await supabase.from("disponibilidades").insert(
    bloques.map((bloque) => ({
      perfil: perfilId,
      dia: bloque.dia,
      desde: bloque.desde,
      hasta: bloque.hasta,
    })),
  );
}

export async function crearUsuario(
  formData: FormData,
): Promise<ResultadoAccion<{ id: string; correoEnviado: boolean }>> {
  await requiereAdmin();
  const nombre = String(formData.get("nombre") ?? "").trim();
  const correo = String(formData.get("correo") ?? "").trim();
  const telefono = String(formData.get("telefono") ?? "").trim();
  const rolParsed = esquemaRol.safeParse(String(formData.get("rol") ?? ""));
  const contrasena = String(formData.get("contrasena") ?? "");
  const leidos = leerBloques(formData);
  if (!leidos.ok) return leidos;

  if (!nombre) return { ok: false, error: "Escribe el nombre." };
  if (!correo) return { ok: false, error: "Escribe el correo." };
  if (!rolParsed.success) return { ok: false, error: "Elige un perfil." };
  if (contrasena.length < 8) {
    return { ok: false, error: "La contraseña debe tener al menos 8 caracteres." };
  }

  const admin = crearClienteAdmin();
  const { data, error } = await admin.auth.admin.createUser({
    email: correo,
    password: contrasena,
    email_confirm: true,
  });
  if (error || !data.user) {
    return { ok: false, error: "No se pudo crear el usuario." };
  }

  const supabase = await crearClienteServidor();
  const { error: errorPerfil } = await supabase.from("perfiles").insert({
    id: data.user.id,
    nombre,
    correo,
    telefono,
    rol: rolParsed.data,
  });
  if (errorPerfil) {
    await admin.auth.admin.deleteUser(data.user.id);
    return { ok: false, error: "No se pudo guardar el perfil." };
  }

  await guardarDisponibilidad(data.user.id, leidos.bloques);
  const correoEnviado = await enviarAccesoAlCrear({ nombre, correo, contrasena });
  revalidatePath("/usuarios");
  revalidatePath("/estudiantes");
  return { ok: true, datos: { id: data.user.id, correoEnviado } };
}

export async function editarUsuario(
  usuarioId: string,
  formData: FormData,
): Promise<ResultadoAccion<void>> {
  await requiereAdmin();
  const supabase = await crearClienteServidor();
  const { data: fila } = await supabase
    .from("perfiles")
    .select("id, es_super_admin")
    .eq("id", usuarioId)
    .maybeSingle();
  if (!fila) return { ok: false, error: "Ese usuario no existe." };

  const nombre = String(formData.get("nombre") ?? "").trim();
  const correo = String(formData.get("correo") ?? "").trim();
  const telefono = String(formData.get("telefono") ?? "").trim();
  const rolParsed = esquemaRol.safeParse(String(formData.get("rol") ?? ""));
  if (!nombre) return { ok: false, error: "Escribe el nombre." };
  if (!correo) return { ok: false, error: "Escribe el correo." };
  if (!rolParsed.success) return { ok: false, error: "Elige un perfil." };
  if (fila.es_super_admin && rolParsed.data !== "admin") {
    return { ok: false, error: "No se puede cambiar el perfil del super administrador." };
  }
  const leidos = leerBloques(formData);
  if (!leidos.ok) return leidos;

  const { error } = await supabase
    .from("perfiles")
    .update({
      nombre,
      correo,
      telefono,
      rol: fila.es_super_admin ? "admin" : rolParsed.data,
    })
    .eq("id", usuarioId);
  if (error) return { ok: false, error: "No se pudo guardar el usuario." };

  const admin = crearClienteAdmin();
  await admin.auth.admin.updateUserById(usuarioId, { email: correo });
  await guardarDisponibilidad(usuarioId, leidos.bloques);
  revalidatePath("/usuarios");
  revalidatePath("/estudiantes");
  revalidatePath("/perfil");
  return { ok: true, datos: undefined };
}

export async function eliminarUsuario(
  usuarioId: string,
): Promise<ResultadoAccion<void>> {
  await requiereAdmin();
  const supabase = await crearClienteServidor();
  const { data: fila } = await supabase
    .from("perfiles")
    .select("id, nombre, es_super_admin")
    .eq("id", usuarioId)
    .maybeSingle();
  if (!fila) return { ok: false, error: "Ese usuario no existe." };
  if (fila.es_super_admin) {
    return { ok: false, error: "No se puede eliminar al super administrador." };
  }

  const admin = crearClienteAdmin();
  await admin
    .from("tareas")
    .update({ iniciada_por_nombre: fila.nombre })
    .eq("iniciada_por", usuarioId)
    .is("iniciada_por_nombre", null);
  await admin
    .from("tareas")
    .update({ completada_por_nombre: fila.nombre })
    .eq("completada_por", usuarioId)
    .is("completada_por_nombre", null);
  await admin
    .from("pasos")
    .update({ marcado_por_nombre: fila.nombre })
    .eq("marcado_por", usuarioId)
    .is("marcado_por_nombre", null);
  const { error } = await admin.auth.admin.deleteUser(usuarioId);
  if (error) return { ok: false, error: "No se pudo eliminar el usuario." };
  revalidatePath("/usuarios");
  revalidatePath("/estudiantes");
  revalidatePath("/tareas");
  revalidatePath("/tablero");
  return { ok: true, datos: undefined };
}

export async function cambiarContrasenaDe(
  usuarioId: string,
  formData: FormData,
): Promise<ResultadoAccion<void>> {
  await requiereAdmin();
  const supabase = await crearClienteServidor();
  const { data: fila } = await supabase
    .from("perfiles")
    .select("es_super_admin")
    .eq("id", usuarioId)
    .maybeSingle();
  if (!fila) return { ok: false, error: "Ese usuario no existe." };
  if (fila.es_super_admin) {
    return {
      ok: false,
      error: "Nadie más puede cambiar la contraseña del super administrador.",
    };
  }
  const nueva = String(formData.get("nueva") ?? "");
  if (nueva.length < 8) {
    return { ok: false, error: "La contraseña debe tener al menos 8 caracteres." };
  }
  const admin = crearClienteAdmin();
  const { error } = await admin.auth.admin.updateUserById(usuarioId, {
    password: nueva,
  });
  if (error) return { ok: false, error: "No se pudo cambiar la contraseña." };
  return { ok: true, datos: undefined };
}

export async function cambiarMiContrasena(
  formData: FormData,
): Promise<ResultadoAccion<void>> {
  const perfil = await obtenerPerfilActual();
  if (!perfil) return { ok: false, error: "Inicia sesión." };
  const actual = String(formData.get("actual") ?? "");
  const nueva = String(formData.get("nueva") ?? "");
  if (!actual || nueva.length < 8) {
    return { ok: false, error: "Escribe la contraseña actual y una nueva de al menos 8 caracteres." };
  }
  const supabase = await crearClienteServidor();
  const { error: errorAuth } = await supabase.auth.signInWithPassword({
    email: perfil.correo,
    password: actual,
  });
  if (errorAuth) {
    return { ok: false, error: "La contraseña actual no es correcta." };
  }
  const { error } = await supabase.auth.updateUser({ password: nueva });
  if (error) return { ok: false, error: "No se pudo guardar la contraseña." };
  return { ok: true, datos: undefined };
}

export type { Rol };
