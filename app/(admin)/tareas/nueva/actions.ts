"use server";

import { crearTarea as crear } from "@/lib/tareas/acciones";

export async function crearTarea(formData: FormData) {
  return crear(formData);
}
