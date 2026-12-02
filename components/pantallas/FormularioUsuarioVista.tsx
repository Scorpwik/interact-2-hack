"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto } from "@/components/ui-i2h/Campo";
import { EditorDisponibilidad } from "@/components/ui-i2h/EditorDisponibilidad";
import { claveDia, DIAS_SEMANA } from "@/lib/usuarios/dias";
import type { AccionFormulario, BloqueDisponibilidad } from "@/lib/tipos";

export function FormularioUsuarioVista({
  modo,
  valores,
  errores,
  accion,
  cargando,
}: {
  modo: "crear" | "editar";
  valores: {
    nombre: string;
    correo: string;
    telefono: string;
    rol: "admin" | "estudiante";
    contrasena: string;
    bloques: BloqueDisponibilidad[];
  };
  errores: Record<string, string>;
  accion: AccionFormulario;
  cargando?: boolean;
}) {
  const [bloques, setBloques] = useState(() =>
    valores.bloques.map((bloque) => ({
      ...bloque,
      dia: claveDia(bloque.dia) ?? "lunes",
    })),
  );

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    datos.set("disponibilidad", JSON.stringify(bloques));
    void accion(datos);
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-esp-5" noValidate>
      <h1 className="font-display text-h1 font-black uppercase">
        {modo === "crear" ? "Nuevo usuario" : "Editar usuario"}
      </h1>
      <CampoTexto
        etiqueta="Nombre"
        name="nombre"
        obligatorio
        defaultValue={valores.nombre}
        error={errores.nombre}
      />
      <CampoTexto
        etiqueta="Correo"
        name="correo"
        type="email"
        obligatorio
        defaultValue={valores.correo}
        error={errores.correo}
      />
      <CampoTexto
        etiqueta="Teléfono"
        name="telefono"
        obligatorio
        defaultValue={valores.telefono}
        error={errores.telefono}
      />
      <label className="flex flex-col gap-esp-1 font-texto text-cuerpo font-semibold">
        Perfil
        <select
          name="rol"
          defaultValue={valores.rol}
          aria-invalid={Boolean(errores.rol)}
          aria-describedby={errores.rol ? "rol-error" : undefined}
          className="min-h-esp-7 border-2 border-borde-control bg-superficie px-esp-3 font-texto text-cuerpo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          <option value="estudiante">Estudiante</option>
          <option value="admin">Administrador</option>
        </select>
        {errores.rol ? (
          <span id="rol-error" role="alert" className="font-texto text-meta font-normal text-error">
            {errores.rol}
          </span>
        ) : null}
      </label>
      {modo === "crear" ? (
        <CampoTexto
          etiqueta="Contraseña inicial"
          name="contrasena"
          type="password"
          obligatorio
          defaultValue={valores.contrasena}
          error={errores.contrasena}
        />
      ) : null}
      <EditorDisponibilidad
        bloques={bloques}
        dias={DIAS_SEMANA}
        onChange={setBloques}
        error={errores.disponibilidad}
      />
      <div className="flex flex-wrap gap-esp-3">
        <Boton variante="primario" type="submit" cargando={cargando}>
          Guardar usuario
        </Boton>
        <Link
          href="/usuarios"
          className="inline-flex min-h-esp-7 items-center border-2 border-accion px-esp-4 font-texto text-boton font-semibold text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
