import { EstadoCargando, type FormaCarga } from "./EstadoCargando";

export default function CargandoRuta({
  forma = "tarjetas",
}: {
  forma?: FormaCarga;
}) {
  return <EstadoCargando forma={forma} />;
}

function crear(forma: FormaCarga) {
  return function CargaDeRuta() {
    return <EstadoCargando forma={forma} />;
  };
}

export const CargandoTablero = crear("tablero");
export const CargandoLista = crear("lista");
export const CargandoFormulario = crear("formulario");
export const CargandoDetalle = crear("detalle");
export const CargandoMisTareas = crear("mis-tareas");
