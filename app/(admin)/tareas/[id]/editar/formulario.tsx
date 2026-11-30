"use client";

import { useEffect, useState } from "react";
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
      {puedeEliminar ? <EliminarTareaBoton tareaId={tareaId} /> : null}
    </div>
  );
}
