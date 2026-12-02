"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { Boton } from "@/components/ui-i2h/Boton";
import { FormularioTareaVista } from "@/components/pantallas/FormularioTareaVista";
import { EliminarTareaBoton } from "@/app/(admin)/tareas/[id]/editar/eliminar-boton";
import {
  editarTarea,
  liberarBloqueo,
  renovarBloqueo,
  type ValoresEdicion,
} from "@/lib/tareas/edicion";
import type { OpcionResponsable } from "@/lib/tipos";

const liberacionesPendientes = new Map<string, number>();

export function FormularioEditarTarea({
  tareaId,
  valores,
  opciones,
  lugares,
  puedeEliminar,
}: {
  tareaId: string;
  valores: ValoresEdicion;
  opciones: OpcionResponsable[];
  lugares: string[];
  puedeEliminar: boolean;
}) {
  const router = useRouter();
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const previo = liberacionesPendientes.get(tareaId);
    if (previo) window.clearTimeout(previo);
    const renovar = window.setInterval(() => {
      void renovarBloqueo(tareaId);
    }, 2 * 60 * 1000);
    function alSalir() {
      void liberarBloqueo(tareaId);
    }
    window.addEventListener("pagehide", alSalir);
    return () => {
      window.clearInterval(renovar);
      window.removeEventListener("pagehide", alSalir);
      const espera = window.setTimeout(() => {
        void liberarBloqueo(tareaId);
        liberacionesPendientes.delete(tareaId);
      }, 400);
      liberacionesPendientes.set(tareaId, espera);
    };
  }, [tareaId]);

  async function cancelar() {
    await liberarBloqueo(tareaId);
    router.push("/tablero");
  }

  return (
    <div className="flex flex-col gap-esp-5">
      <FormularioTareaVista
        modo="editar"
        valores={valores}
        opciones={opciones}
        lugares={lugares}
        errores={errores}
        cargando={cargando}
        accion={async (formData) => {
          flushSync(() => setCargando(true));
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
          router.push("/tablero");
          router.refresh();
          return resultado;
        }}
      />
      <Boton variante="secundario" type="button" onClick={() => void cancelar()}>
        Cancelar y liberar
      </Boton>
      {puedeEliminar ? <EliminarTareaBoton tareaId={tareaId} /> : null}
    </div>
  );
}
