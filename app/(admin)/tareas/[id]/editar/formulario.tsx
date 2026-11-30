"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { Boton } from "@/components/ui-i2h/Boton";
import { FormularioTareaVista } from "@/components/pantallas/FormularioTareaVista";
import {
  editarTarea,
  eliminarTarea,
  liberarBloqueo,
  renovarBloqueo,
  type ValoresEdicion,
} from "@/lib/tareas/edicion";
import type { OpcionResponsable } from "@/lib/tipos";

export function FormularioEditarTarea({
  tareaId,
  valores,
  opciones,
  puedeEliminar,
}: {
  tareaId: string;
  valores: ValoresEdicion;
  opciones: OpcionResponsable[];
  puedeEliminar: boolean;
}) {
  const router = useRouter();
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [cargando, setCargando] = useState(false);
  const [confirmar, setConfirmar] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      void renovarBloqueo(tareaId);
    }, 2 * 60 * 1000);
    return () => window.clearInterval(id);
  }, [tareaId]);

  async function cancelar() {
    await liberarBloqueo(tareaId);
    router.push("/tareas");
  }

  async function borrar() {
    const resultado = await eliminarTarea(tareaId);
    if (!resultado.ok) {
      avisar({ variante: "bloqueo", mensaje: resultado.error });
      setConfirmar(false);
      return;
    }
    avisar({ variante: "confirmacion", mensaje: "Tarea eliminada." });
    router.push("/tareas");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-esp-5">
      <FormularioTareaVista
        modo="editar"
        valores={valores}
        opciones={opciones}
        errores={errores}
        cargando={cargando}
        accion={async (formData) => {
          setCargando(true);
          const resultado = await editarTarea(tareaId, formData);
          setCargando(false);
          if (!resultado.ok) {
            setErrores(resultado.campos ?? {});
            avisar({
              variante: resultado.campos ? "error" : "bloqueo",
              mensaje: resultado.error,
            });
            return resultado;
          }
          avisar({ variante: "confirmacion", mensaje: "Tarea guardada." });
          router.push("/tareas");
          router.refresh();
          return resultado;
        }}
      />
      <Boton variante="secundario" type="button" onClick={() => void cancelar()}>
        Cancelar y liberar
      </Boton>
      {puedeEliminar ? (
        confirmar ? (
          <div className="flex flex-col gap-esp-3 border-2 border-error p-esp-4">
            <p className="font-texto text-cuerpo">
              ¿Eliminar esta tarea? No se puede deshacer.
            </p>
            <Boton variante="peligro" type="button" onClick={() => void borrar()}>
              Eliminar
            </Boton>
            <Boton
              variante="secundario"
              type="button"
              onClick={() => setConfirmar(false)}
            >
              No eliminar
            </Boton>
          </div>
        ) : (
          <Boton
            variante="peligro"
            type="button"
            onClick={() => setConfirmar(true)}
          >
            Eliminar tarea
          </Boton>
        )
      ) : null}
    </div>
  );
}
