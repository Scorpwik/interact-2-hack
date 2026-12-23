"use server";

import { revalidatePath } from "next/cache";

import { obtenerPerfilActual, requiereAdmin } from "@/lib/auth/sesion";
import { crearClienteAdmin } from "@/lib/supabase/admin";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { enviarAccesoAlCrear } from "@/lib/usuarios/correo";
import { esCorreoDemoPublico, mismoAmbitoQueActual } from "@/lib/demo/ambito";
import { validarFormularioUsuario } from "@/lib/usuarios/validacion";
import type { BloqueDisponibilidad, ResultadoAccion, Rol } from "@/lib/tipos";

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
  const validado = validarFormularioUsuario(formData, "crear");
  if (!validado.ok) return validado;
  const { nombre, correo, telefono, rol, contrasena, bloques } = validado.datos;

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
    rol,
  });
  if (errorPerfil) {
    await admin.auth.admin.deleteUser(data.user.id);
    return { ok: false, error: "No se pudo guardar el perfil." };
  }

  await guardarDisponibilidad(data.user.id, bloques);
  const correoEnviado = await enviarAccesoAlCrear({ nombre, correo, contrasena });
  revalidatePath("/usuarios");
  revalidatePath("/estudiantes");
  return { ok: true, datos: { id: data.user.id, correoEnviado } };
}

export async function editarUsuario(
  usuarioId: string,
  formData: FormData,
): Promise<ResultadoAccion<void>> {
  const actual = await requiereAdmin();
  if (!(await mismoAmbitoQueActual(actual.id, usuarioId))) {
    return { ok: false, error: "Ese usuario no existe." };
  }
  const supabase = await crearClienteServidor();
  const { data: fila } = await supabase
    .from("perfiles")
    .select("id, correo, es_super_admin")
    .eq("id", usuarioId)
    .maybeSingle();
  if (!fila) return { ok: false, error: "Ese usuario no existe." };

  const validado = validarFormularioUsuario(formData, "editar");
  if (!validado.ok) return validado;
  const { nombre, correo, telefono, rol, bloques } = validado.datos;
  if (esCorreoDemoPublico(fila.correo) && correo.trim().toLowerCase() !== fila.correo.toLowerCase()) {
    return { ok: false, error: "La cuenta de prueba no puede cambiar de correo." };
  }
  if (fila.es_super_admin && rol !== "admin") {
    return { ok: false, error: "No se puede cambiar el perfil del super administrador." };
  }

  const { error } = await supabase
    .from("perfiles")
    .update({
      nombre,
      correo,
      telefono,
      rol: fila.es_super_admin ? "admin" : rol,
    })
    .eq("id", usuarioId);
  if (error) return { ok: false, error: "No se pudo guardar el usuario." };

  const admin = crearClienteAdmin();
  await admin.auth.admin.updateUserById(usuarioId, { email: correo });
  await guardarDisponibilidad(usuarioId, bloques);
  revalidatePath("/usuarios");
  revalidatePath("/estudiantes");
  revalidatePath("/perfil");
  return { ok: true, datos: undefined };
}

export async function eliminarUsuario(
  usuarioId: string,
): Promise<ResultadoAccion<void>> {
  const actual = await requiereAdmin();
  if (!(await mismoAmbitoQueActual(actual.id, usuarioId))) {
    return { ok: false, error: "Ese usuario no existe." };
  }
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
  const actual = await requiereAdmin();
  if (!(await mismoAmbitoQueActual(actual.id, usuarioId))) {
    return { ok: false, error: "Ese usuario no existe." };
  }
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
  if (esCorreoDemoPublico(perfil.correo)) {
    return { ok: false, error: "La cuenta de prueba no permite cambiar la contraseña." };
  }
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
