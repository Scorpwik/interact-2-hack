# Duración de avisos

**Fecha:** 2 de diciembre de 2026  
**Manda:** DESIGN.md §5.8 (PRD › DESIGN.md › spec).

| Variante | DESIGN.md §5.8 | Pedido de la prueba del 30-nov |
| --- | --- | --- |
| Confirmación | 4 s, se puede cerrar | Que ninguno se quede para siempre |
| Error | Hasta que se cierre | Que ninguno se quede para siempre |
| Por vencer | Hasta que se abra o cierre | — |
| Tarea abierta | Mientras aplique | — |
| Bloqueo | Mientras aplique | — |

La prueba pidió que ningún aviso se quede para siempre. Eso choca con error, por vencer, tarea abierta y bloqueo. Se deja DESIGN.md: confirmación 4 s; el resto hasta que la persona lo cierre (botón «Cerrar»). No se usa el cierre automático de 5 s.

Cuando Joshua agregue `--mov-aviso-confirmacion: 4000ms` en `app/globals.css`, `avisar()` lo lee. Hasta entonces el respaldo es 4000 ms según §5.8.
