"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto } from "@/components/ui-i2h/Campo";
import { DialogoConfirmar } from "@/components/ui-i2h/DialogoConfirmar";
import { LugaresVista } from "@/components/pantallas/LugaresVista";
import { crearLugar, editarLugar, eliminarLugar } from "@/lib/lugares/acciones";
import type { LugarFila } from "@/lib/tipos";

export function ListaLugares({ lugares }: { lugares: LugarFila[] }) {
  const router = useRouter();
  const [editar, setEditar] = useState<string | null>(null);
  const [borrar, setBorrar] = useState<string | null>(null);
  const [errorNombre, setErrorNombre] = useState<string | undefined>();
  const editando = lugares.find((lugar) => lugar.id === editar);

  async function guardarNuevo(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const form = evento.currentTarget;
    const resultado = await crearLugar(new FormData(form));
    if (!resultado.ok) {
      setErrorNombre(resultado.campos?.nombre ?? resultado.error);
      avisar({ variante: "error", mensaje: resultado.error });
      return;
    }
    setErrorNombre(undefined);
    form.reset();
    avisar({ variante: "confirmacion", mensaje: "Lugar guardado." });
    router.refresh();
  }

  async function guardarEdicion(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!editar) return;
    const resultado = await editarLugar(editar, new FormData(evento.currentTarget));
    if (!resultado.ok) {
      avisar({ variante: "error", mensaje: resultado.error });
      return;
    }
    setEditar(null);
    avisar({ variante: "confirmacion", mensaje: "Lugar actualizado." });
    router.refresh();
  }

  return (
    <>
      <LugaresVista
        lugares={lugares}
        onEditar={(id) => setEditar(id)}
        onEliminar={(id) => setBorrar(id)}
        formulario={
          <form
            onSubmit={editar ? guardarEdicion : guardarNuevo}
            className="flex max-w-[32rem] flex-col gap-esp-3"
          >
            <CampoTexto
              etiqueta={editar ? "Editar lugar" : "Nuevo lugar"}
              name="nombre"
              obligatorio
              defaultValue={editando?.nombre ?? ""}
              key={editar ?? "nuevo"}
              error={errorNombre}
            />
            <div className="flex flex-wrap gap-esp-2">
              <Boton variante="primario" type="submit">
                {editar ? "Guardar cambios" : "Agregar lugar"}
              </Boton>
              {editar ? (
                <Boton
                  variante="secundario"
                  type="button"
                  onClick={() => setEditar(null)}
                >
                  Cancelar
                </Boton>
              ) : null}
            </div>
          </form>
        }
      />
      <DialogoConfirmar
        abierto={Boolean(borrar)}
        titulo="Eliminar lugar"
        mensaje="¿Eliminar este lugar de la lista? Las tareas que ya lo usan no se pueden quedar sin catálogo."
        textoConfirmar="Eliminar"
        variante="peligro"
        onCancelar={() => setBorrar(null)}
        onConfirmar={() => {
          if (!borrar) return;
          void (async () => {
            const resultado = await eliminarLugar(borrar);
            setBorrar(null);
            if (!resultado.ok) {
              avisar({ variante: "error", mensaje: resultado.error });
              return;
            }
            avisar({ variante: "confirmacion", mensaje: "Lugar eliminado." });
            router.refresh();
          })();
        }}
      />
    </>
  );
}
