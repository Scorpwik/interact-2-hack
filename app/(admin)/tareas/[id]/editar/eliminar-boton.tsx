"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { Boton } from "@/components/ui-i2h/Boton";
import { eliminarTarea } from "@/lib/tareas/edicion";

export function EliminarTareaBoton({ tareaId }: { tareaId: string }) {
  const router = useRouter();
  const [confirmar, setConfirmar] = useState(false);

  async function borrar() {
    const resultado = await eliminarTarea(tareaId);
    if (!resultado.ok) {
      avisar({ variante: "bloqueo", mensaje: resultado.error });
      setConfirmar(false);
      return;
    }
    avisar({ variante: "confirmacion", mensaje: "Tarea eliminada." });
    router.push("/tablero");
    router.refresh();
  }

  if (!confirmar) {
    return (
      <Boton variante="peligro" type="button" onClick={() => setConfirmar(true)}>
        Eliminar tarea
      </Boton>
    );
  }

  return (
    <div className="flex flex-col gap-esp-3 border-2 border-error p-esp-4">
      <p className="font-texto text-cuerpo">
        ¿Eliminar esta tarea? No se puede deshacer.
      </p>
      <Boton variante="peligro" type="button" onClick={() => void borrar()}>
        Eliminar
      </Boton>
      <Boton variante="secundario" type="button" onClick={() => setConfirmar(false)}>
        No eliminar
      </Boton>
    </div>
  );
}
