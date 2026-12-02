# Conexión de vistas · 2 de diciembre de 2026

Raymond conectó las pantallas de DESIGN.md en las rutas con datos (carpetas que eran de Joshua) y dejó las reglas R21 y R28 en el servidor y en el selector.

## Qué se montó

| Ruta | Vista o componente |
| --- | --- |
| `/mis-tareas` | `MisTareasVista` + `TarjetaSenal` (la más próxima, aunque esté vencida) |
| `/tarea/[id]` | `DetalleTareaVista` (`ItemChecklist`, `Temporizador`, `DeslizarParaCompletar`) |
| `/completadas` | `CompletadasVista` |
| `/tareas` | `TarjetaTarea` con enlace a `/tablero/[id]` |
| `/login` | `LoginVista` |

`/usuarios`, `/estudiantes`, `/perfil`, `/tareas/nueva`, `/tareas/[id]/editar` y `/tareas/[id]/reasignar` ya usaban las vistas.

## Reglas

- **R28.** El selector recalcula `disponible` con la hora de vencimiento (`opcionesSegunVence`). Luis a las 18:30 sale deshabilitado, salvo urgente. El servidor sigue validando con `asegurarDisponibles`.
- **R21.** `tomarBloqueo` no abre editar si la tarea no es Pendiente ni Sin asignar sin pasos. Una vencida con pasos redirige con el aviso de bloqueo.
- **Guardar tarea.** El `proxy` no manda a `/login` un POST de acción de servidor (`Next-Action`). Si no hay sesión, la acción responde error y el formulario se queda.

## Tokens (D-09)

En `app/globals.css`: `--ancho-contenido`, `--alto-pista-progreso`, `--mov-aviso-confirmacion`. El diálogo de shadcn queda en radio 0.

## Qué sigue haciendo falta a mano

- `npm run demo` 15 minutos antes de presentar.
- Probar en un celular real y con dos pantallas a la vez (P30).
- R13 «En edición» con dos administradores.
