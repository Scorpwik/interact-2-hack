import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  ListTodo,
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
  | "estudiantes"
  | "usuarios";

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
  { clave: "tareas", href: "/tareas", texto: "Tareas", icono: ListTodo },
  { clave: "estudiantes", href: "/estudiantes", texto: "Estudiantes", icono: Users },
  { clave: "usuarios", href: "/usuarios", texto: "Usuarios", icono: UserRound },
];

export function destinosDe(rol: Rol): DestinoNav[] {
  return rol === "admin" ? DESTINOS_ADMIN : DESTINOS_ESTUDIANTE;
}
