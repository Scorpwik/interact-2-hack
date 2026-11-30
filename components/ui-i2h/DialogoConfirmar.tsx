"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Boton } from "./Boton";

export function DialogoConfirmar({
  abierto,
  titulo,
  mensaje,
  textoConfirmar,
  variante,
  onConfirmar,
  onCancelar,
}: {
  abierto: boolean;
  titulo: string;
  mensaje: string;
  textoConfirmar: string;
  variante: "peligro" | "primario";
  onConfirmar: () => void;
  onCancelar: () => void;
}) {
  return (
    <Dialog
      open={abierto}
      onOpenChange={(open) => {
        if (!open) onCancelar();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="rounded-none shadow-[var(--sombra-flotante)] sm:rounded-none [&]:rounded-none"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-h2 font-black uppercase">
            {titulo}
          </DialogTitle>
          <DialogDescription className="font-texto text-cuerpo text-texto">
            {mensaje}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="rounded-none">
          <Boton variante="secundario" onClick={onCancelar}>
            Cancelar
          </Boton>
          <Boton variante={variante} onClick={onConfirmar}>
            {textoConfirmar}
          </Boton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
