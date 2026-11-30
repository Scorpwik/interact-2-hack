# Prueba de reglas de negocio · P33

**Fecha:** 30 de noviembre de 2026 · **Rama:** `docs/prueba-reglas` · **Entorno:** `npm run dev` (`http://localhost:3000`)

**Anchos previstos:** 390 px (estudiante) y 1280 px (administrador), según la skill de revisión mobile-first.

**No se cambió código.** Este archivo es el único entregable.

## Condición que detiene la prueba

El plan pide **un administrador y dos estudiantes de prueba**. P29 (carga de `datos-demo/demo.json`) sigue pendiente.

Pasos hechos:

1. Abrir `/login` a 390 px.
2. Entrar con `mateo.cruz@example.com` y la contraseña de demo del JSON (`demo-mateo`).
3. Resultado: aviso «Correo o contraseña incorrectos.»
4. No se leyeron `.env*` ni se inventaron contraseñas del super administrador.
5. Sin sesión de administrador no se pueden crear los dos estudiantes desde `/usuarios/nuevo`.

**Conclusión:** no hay dos estudiantes (ni siquiera uno) con los que recorrer R3–R28. **No se inventan resultados.** Todas las filas quedan en **no se pudo comprobar**. Eso no es un «no pasa» de P14, P15, P17 o P18: es un bloqueo de entorno (P29 + cuentas).

Cuando existan Mateo (admin), Ana y Luis (estudiantes) o equivalentes, repetir la tabla. Mientras tanto no se abre comentario en los PR de esos pasos.

## Tabla

| Regla | Pasos para probarla | Resultado esperado (PRD) | Resultado obtenido | Pasa |
| --- | --- | --- | --- | --- |
| R3 | Con un administrador: abrir `/usuarios`. Comprobar que el super administrador no se puede borrar ni se le cambia la contraseña. | «Existe un único super administrador fijo, que no se crea ni se borra desde la herramienta (N-13, D-S-03). Nadie más puede cambiar su contraseña (D-S-04).» | No se pudo entrar. | no se pudo comprobar |
| R6 | Con un administrador: un estudiante es el único responsable de una tarea pendiente; eliminarlo. Repetir cuando quedan otros responsables. | «Al eliminar a un estudiante, la tarea no se borra: él deja de ser responsable, y si la tarea se queda sin responsables, pasa a «Sin asignar» (D-S-18). […] Las tareas que completó y los pasos que marcó siguen mostrando su nombre.» | No hay estudiantes que eliminar. | no se pudo comprobar |
| R13 | Dos administradores (o el super administrador y un admin): uno abre editar; el otro intenta entrar a la misma tarea. | «Mientras un administrador edita una tarea, su tarjeta muestra que está «en edición», y **nadie más puede entrar a ella** hasta que termine […]. El bloqueo se libera cuando el administrador guarda, cancela o cierra sesión, o tras 15 minutos sin actividad.» | Una sola sesión posible y sin tareas de demo. | no se pudo comprobar |
| R17 | Estudiante A marca un paso en la tarea 1; intenta marcar un paso en la tarea 2. | «mientras tenga una tarea abierta sin terminar, **no puede empezar otra**: si lo intenta, la herramienta le avisa por qué.» | No hay estudiantes ni tareas asignadas. | no se pudo comprobar |
| R18 | En una tarea no completada, un responsable desmarca el último paso marcado. | «cualquier responsable puede desmarcar un paso. Si quedan cero pasos marcados, la tarea vuelve a Pendiente, o sigue Vencida.» | No se ejecutó. | no se pudo comprobar |
| R21 | Intentar editar una Pendiente, una Sin asignar sin pasos, una En ejecución y una Sin asignar con pasos. | «Una tarea se puede editar solo si está Pendiente, o Sin asignar sin pasos marcados. En ejecución no se puede editar. Una Sin asignar con pasos marcados solo admite que se le agreguen responsables.» | Sin tareas en la base de demo. | no se pudo comprobar |
| R22 | Intentar eliminar Pendiente, Sin asignar sin pasos, Vencida, En ejecución y Completada. | «Se pueden eliminar las tareas Pendientes, las Sin asignar sin pasos marcados y las Vencidas. No se pueden eliminar las tareas En ejecución ni las Completadas.» | Sin tareas. | no se pudo comprobar |
| R25 | En `/tareas/[id]/reasignar` de una vencida: guardar sin hora nueva; luego con hora nueva y otros responsables. | «Al reasignar una tarea vencida, el administrador **debe** poner una nueva hora de vencimiento, y puede cambiar los responsables. Los pasos marcados se conservan, y la tarea toma el estado que le corresponda según R11.» | Sin tarea vencida. | no se pudo comprobar |
| R27 | Marcar urgente al crear; comprobar que los dos estudiantes la ven primero. | «Una tarea marcada como urgente se asigna a todos los estudiantes, que se suman a los responsables que ya tenía. Todos la ven en su lista y va primero dentro de su grupo.» | Hacen falta dos estudiantes. | no se pudo comprobar |
| R28 | Asignar a un estudiante cuya disponibilidad no cubre la hora de vencimiento; repetir como urgente. | «No se le puede asignar una tarea si no está disponible […]. Las urgentes son la excepción, porque van a todos.» | Hace falta disponibilidad cargada (P29). | no se pudo comprobar |

## Capturas

No hay capturas de reglas cumplidas. La única evidencia de este paso es el rechazo de login de demo en `/login` (mismo aviso que P12).

## Qué falta para repetir la prueba

1. Merge y ejecución de P29 (`scripts` de carga + `datos-demo/demo.json`).
2. Confirmar en `/usuarios` al menos: un administrador, dos estudiantes, el super administrador visible y no editable.
3. Recorrer la tabla en 390 px (lista y detalle del estudiante) y 1280 px (tablero, usuarios, reasignar).

Hasta entonces, **ningún «no pasa» se atribuye a P14, P15, P17 o P18**.
