import { EstadoCargando, type FormaCarga } from "./EstadoCargando";

export default function CargandoRuta({
  forma = "tareas",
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
export const CargandoLista = crear("usuarios");
export const CargandoUsuarios = crear("usuarios");
export const CargandoEstudiantes = crear("estudiantes");
export const CargandoLugares = crear("lugares");
export const CargandoTarjetas = crear("tareas");
export const CargandoTareas = crear("tareas");
export const CargandoCompletadas = crear("completadas");
export const CargandoFormulario = crear("formulario-tarea");
export const CargandoFormularioUsuario = crear("formulario-usuario");
export const CargandoDetalle = crear("detalle");
export const CargandoDetalleAdmin = crear("detalle-admin");
export const CargandoMisTareas = crear("mis-tareas");
export const CargandoPerfil = crear("perfil");
export const CargandoReasignar = crear("reasignar");
export const CargandoContrasena = crear("contrasena");
