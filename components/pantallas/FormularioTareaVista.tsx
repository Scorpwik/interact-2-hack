"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto, AreaTexto, CampoSelect } from "@/components/ui-i2h/Campo";
import { SelectorFechaHora } from "@/components/ui-i2h/SelectorFechaHora";
import { CasillaUrgente } from "@/components/ui-i2h/CasillaUrgente";
import { EditorPasos } from "@/components/ui-i2h/EditorPasos";
import { SelectorResponsables } from "@/components/ui-i2h/SelectorResponsables";
import { opcionesSegunVence } from "@/lib/asignacion/disponibilidad";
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
  lugares = [],
  errores,
  accion,
  cargando,
}: {
  modo: "crear" | "editar";
  valores: ValoresFormularioTarea;
  opciones: OpcionResponsable[];
  lugares?: string[];
  errores: Record<string, string>;
  accion: AccionFormulario;
  cargando?: boolean;
}) {
  const [pasos, setPasos] = useState(valores.pasos);
  const [urgente, setUrgente] = useState(valores.urgente);
  const [vence, setVence] = useState(valores.vence);
  const [lista, setLista] = useState(opciones);
  const [venceCorregido, setVenceCorregido] = useState(false);
  const [erroresVistos, setErroresVistos] = useState(errores);
  if (errores !== erroresVistos) {
    setErroresVistos(errores);
    setVenceCorregido(false);
  }
  const visibles = opcionesSegunVence(lista, vence, urgente);

  function alternar(id: string) {
    setLista((actual) =>
      actual.map((opcion) =>
        opcion.id === id
          ? { ...opcion, seleccionado: !opcion.seleccionado }
          : opcion,
      ),
    );
  }

  function cambiarVence(siguiente: string) {
    setVence(siguiente);
    setVenceCorregido(true);
    setLista((actual) => {
      const segun = opcionesSegunVence(actual, siguiente, urgente);
      return actual.map((opcion, indice) =>
        segun[indice] && !segun[indice].disponible && !urgente
          ? { ...opcion, seleccionado: false }
          : opcion,
      );
    });
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    for (const opcion of visibles) {
      if (opcion.seleccionado && (urgente || opcion.disponible)) {
        datos.append("responsables", opcion.id);
      }
    }
    datos.set("urgente", urgente ? "on" : "");
    void accion(datos);
  }

  return (
    <form
      onSubmit={enviar}
      className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5 pb-esp-4"
      noValidate
    >
      <h1 className="font-display text-h1 font-black uppercase">
        {modo === "crear" ? "Nueva tarea" : "Editar tarea"}
      </h1>
      <section className="flex flex-col gap-esp-4 border-2 border-borde border-t-4 border-t-accion bg-superficie p-esp-4">
        <p className="kicker">Datos</p>
        <h2 className="font-display text-h2 font-black uppercase">Datos</h2>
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
        <SelectorFechaHora
          etiqueta="Fecha y hora de vencimiento"
          name="vence"
          obligatorio
          ayuda="Hora de Ecuador"
          value={vence}
          onChange={cambiarVence}
          error={venceCorregido ? undefined : errores.vence}
        />
        <CampoSelect
          etiqueta="Lugar"
          name="lugar"
          obligatorio
          defaultValue={valores.lugar}
          error={errores.lugar}
          placeholder="Elige un lugar"
          opciones={Array.from(new Set([...lugares, valores.lugar].filter(Boolean))).map(
            (nombre) => ({ valor: nombre, texto: nombre }),
          )}
        />
      </section>
      <section className="border-2 border-borde border-t-4 border-t-accion bg-superficie p-esp-4">
        <EditorPasos pasos={pasos} onChange={setPasos} error={errores.pasos} />
      </section>
      <section className="flex flex-col gap-esp-4 border-2 border-borde border-t-4 border-t-accion bg-superficie p-esp-4">
        <p className="kicker">Asignación</p>
        <h2 className="font-display text-h2 font-black uppercase">Asignación</h2>
        <CasillaUrgente marcada={urgente} onChange={setUrgente} />
        <SelectorResponsables
          opciones={visibles}
          urgente={urgente}
          onAlternar={alternar}
        />
        {errores.responsables ? (
          <p role="alert" className="font-texto text-meta text-error">
            {errores.responsables}
          </p>
        ) : null}
      </section>
      <div className="flex flex-wrap gap-esp-3">
        <Boton variante="primario" type="submit" cargando={cargando}>
          Guardar tarea
        </Boton>
        <Link href="/tablero" className={FOCO_ENLACE}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
