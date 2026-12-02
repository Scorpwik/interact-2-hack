import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  MapPin,
  UserRound,
  Users,
} from "lucide-react";

import type { Rol } from "@/lib/tipos";

export type ClaveDestino =
  | "mis-tareas"
  | "completadas"
  | "perfil"
  | "tablero"
  | "tareas"
  | "personas"
  | "estudiantes"
  | "usuarios"
  | "lugares";

export type DestinoNav = {
  clave: ClaveDestino;
  href: string;
  texto: string;
  icono: LucideIcon;
};

export const DESTINOS_ESTUDIANTE: DestinoNav[] = [
  { clave: "mis-tareas", href: "/mis-tareas", texto: "Mis tareas", icono: ClipboardList },
  { clave: "completadas", href: "/completadas", texto: "Completadas", icono: CheckCircle2 },
  { clave: "perfil", href: "/perfil", texto: "Perfil", icono: UserRound },
];

export const DESTINOS_ADMIN: DestinoNav[] = [
  { clave: "tablero", href: "/tablero", texto: "Tablero", icono: LayoutDashboard },
  { clave: "personas", href: "/usuarios", texto: "Personas", icono: Users },
  { clave: "lugares", href: "/lugares", texto: "Lugares", icono: MapPin },
];

export function destinoEstaActivo(clave: ClaveDestino, activo: string): boolean {
  if (clave === "personas") {
    return activo === "personas" || activo === "usuarios" || activo === "estudiantes";
  }
  if (clave === "tablero") {
    return activo === "tablero" || activo === "tareas";
  }
  return clave === activo;
}

export function destinosDe(rol: Rol): DestinoNav[] {
  return rol === "admin" ? DESTINOS_ADMIN : DESTINOS_ESTUDIANTE;
}
