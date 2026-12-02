"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { ReasignarVista } from "@/components/pantallas/ReasignarVista";
import { reasignarTarea } from "@/lib/asignacion/acciones";
import type { OpcionResponsable, TareaTarjeta } from "@/lib/tipos";

export function FormularioReasignar({
  tarea,
  opciones,
}: {
  tarea: TareaTarjeta;
  opciones: OpcionResponsable[];
}) {
  const router = useRouter();
  const [nuevaHora, setNuevaHora] = useState("");
  const [seleccionados, setSeleccionados] = useState(
    opciones.filter((opcion) => opcion.seleccionado).map((opcion) => opcion.id),
  );
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);

  return (
    <ReasignarVista
      tarea={tarea}
      opciones={opciones}
      seleccionados={seleccionados}
      nuevaHora={nuevaHora}
      errores={errores}
      enviando={enviando}
      onCambiarHora={setNuevaHora}
      onAlternar={(id) => {
        setSeleccionados((actual) =>
          actual.includes(id)
            ? actual.filter((valor) => valor !== id)
            : [...actual, id],
        );
      }}
      onGuardar={() => {
        void (async () => {
          setEnviando(true);
          const datos = new FormData();
          datos.set("nuevaHora", nuevaHora);
          for (const id of seleccionados) datos.append("responsables", id);
          const resultado = await reasignarTarea(tarea.id, datos);
          setEnviando(false);
          if (!resultado.ok) {
            setErrores(resultado.campos ?? {});
            avisar({ variante: "error", mensaje: resultado.error });
            return;
          }
          avisar({
            variante: "confirmacion",
            mensaje: "Tarea reasignada.",
          });
          router.push("/tablero");
          router.refresh();
        })();
      }}
      onCancelar={() => {
        router.push("/tablero");
      }}
    />
  );
}
