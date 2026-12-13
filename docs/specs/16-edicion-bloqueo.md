# 16 · Edición, eliminación y bloqueo en edición

**Paso:** P15 · **Rama:** `feat/edicion-bloqueo` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Editar y eliminar solo cuando R21 y R22 lo permiten, con un bloqueo de 15 minutos para que no entren dos administradores (R13, S-48).

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Qué se edita | PRD R21, S-42 | Pendiente, o Sin asignar sin pasos marcados. Sin asignar con pasos: solo agregar responsables |
| Qué se elimina | PRD R22 | Pendiente, Sin asignar sin pasos marcados, Vencida. No En ejecución ni Completada |
| Bloqueo | PRD R13, S-48, D-14 | `tomar_bloqueo` / `renovar_bloqueo` / `liberar_bloqueo` |
| Aviso | DESIGN.md §5.8, R37 | Variante `bloqueo` |

## 3. Fuera de alcance

`DialogoConfirmar` (P13, no está en `main`). Validación de disponibilidad (P17). Urgentes masivos (P17). Enganchar `liberar_bloqueo` en `cerrarSesion` (`lib/auth/`, otra carpeta): hay RPC `liberar_bloqueos_mios`; falta llamarla al cerrar sesión.

## 4. Diseño técnico

RPC `SECURITY DEFINER`, `search_path` vacío. El bloqueo vigente es `editando_por` no nulo y `now() - editando_desde < 15 minutes`.

| Función | Efecto |
| --- | --- |
| `tomar_bloqueo(p_tarea)` | Si otro admin tiene bloqueo vigente, falla. Si el propio o caducó, toma |
| `renovar_bloqueo(p_tarea)` | Solo el dueño; actualiza `editando_desde` |
| `liberar_bloqueo(p_tarea)` | Solo el dueño; pone nulos |
| `liberar_bloqueos_mios()` | Todos los del `auth.uid()` |

`lib/tareas/edicion.ts`: `editarTarea` y `eliminarTarea` leen `tareas_vista` y aplican R21/R22. Mensajes: «No se puede editar: la tarea está en ejecución.» y «No se puede eliminar: la tarea está completada.» (u el estado que toque).

Página `/tareas/[id]/editar`: toma bloqueo, renueva cada 2 min, libera al guardar o cancelar. Confirmación de borrar: dos botones en la propia página (sin P13).

## 5. Casos y bordes

| Estado | Editar | Eliminar |
| --- | --- | --- |
| Pendiente | sí | sí |
| Sin asignar, 0 pasos marcados | sí | sí |
| Sin asignar, con pasos marcados | solo responsables | no |
| En ejecución | no | no |
| Vencida | no | sí |
| Completada | no | no |
| Bloqueo ajeno < 15 min | no | — |

## 6. Supuestos y preguntas

- [SUPUESTO S-48] 15 min desde el último `renovar` o `tomar`.
- [SUPUESTO] Renovar cada 2 min con la página abierta cuenta como actividad.
- Pregunta: enganchar `liberar_bloqueos_mios` en `cerrarSesion` (carpeta de P5).

## 7. Cómo se verifica

- Dos sesiones de administrador: D-14.
- lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `lib/auth/` | Lo nombra esta spec |
| `lib/tareas/edicion.ts` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#20](https://github.com/Scorpwik/interact-2-hack/pull/20). Lo que se comprobó entonces está en la sección 7.

## Pendientes

R13 no se probó con dos administradores a la vez. El bloqueo está en el servidor. Ver [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

