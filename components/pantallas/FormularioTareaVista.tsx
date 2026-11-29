"use client";

import { useState } from "react";
import Link from "next/link";

import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto, AreaTexto } from "@/components/ui-i2h/Campo";
import { CasillaUrgente } from "@/components/ui-i2h/CasillaUrgente";
import { EditorPasos } from "@/components/ui-i2h/EditorPasos";
import { SelectorResponsables } from "@/components/ui-i2h/SelectorResponsables";
import type { AccionFormulario, OpcionResponsable } from "@/lib/tipos";

export type ValoresFormularioTarea = {
  nombre: string;
  descripcion: string;
  vence: string;
  lugar: string;
  pasos: string[];
  urgente: boolean;
};

const FOCO_ENLACE =
  "inline-flex min-h-esp-7 items-center justify-center border-2 border-accion px-esp-4 font-texto text-boton font-semibold text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function FormularioTareaVista({
  modo,
  valores,
  opciones,
  errores,
  accion,
  cargando,
}: {
  modo: "crear" | "editar";
  valores: ValoresFormularioTarea;
  opciones: OpcionResponsable[];
  errores: Record<string, string>;
  accion: AccionFormulario;
  cargando?: boolean;
}) {
  const [pasos, setPasos] = useState(valores.pasos);
  const [urgente, setUrgente] = useState(valores.urgente);
  const [lista, setLista] = useState(opciones);

  function alternar(id: string) {
    setLista((actual) =>
      actual.map((opcion) =>
        opcion.id === id
          ? { ...opcion, seleccionado: !opcion.seleccionado }
          : opcion,
      ),
    );
  }

  async function enviar(formData: FormData) {
    for (const opcion of lista) {
      if (opcion.seleccionado) {
        formData.append("responsables", opcion.id);
      }
    }
    formData.set("urgente", urgente ? "on" : "");
    await accion(formData);
  }

  return (
    <form action={enviar} className="flex max-w-full flex-col gap-esp-5" noValidate>
      <h1 className="font-display text-h1 font-black uppercase">
        {modo === "crear" ? "Nueva tarea" : "Editar tarea"}
      </h1>
      <CampoTexto
        etiqueta="Nombre"
        name="nombre"
        obligatorio
        defaultValue={valores.nombre}
        error={errores.nombre}
      />
      <AreaTexto
        etiqueta="Descripción"
        name="descripcion"
        defaultValue={valores.descripcion}
        error={errores.descripcion}
      />
      <CampoTexto
        etiqueta="Fecha y hora de vencimiento"
        name="vence"
        type="datetime-local"
        obligatorio
        defaultValue={valores.vence}
        error={errores.vence}
      />
      <CampoTexto
        etiqueta="Lugar o aula"
        name="lugar"
        obligatorio
        defaultValue={valores.lugar}
        error={errores.lugar}
      />
      <EditorPasos pasos={pasos} onChange={setPasos} error={errores.pasos} />
      <CasillaUrgente marcada={urgente} onChange={setUrgente} />
      <SelectorResponsables
        opciones={lista}
        urgente={urgente}
        onAlternar={alternar}
      />
      {errores.responsables ? (
        <p role="alert" className="font-texto text-meta text-error">
          {errores.responsables}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-esp-3">
        <Boton variante="primario" type="submit" cargando={cargando}>
          Guardar tarea
        </Boton>
        <Link href="/tareas" className={FOCO_ENLACE}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
