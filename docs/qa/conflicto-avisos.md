# Duración de avisos

**Fecha:** 2 de diciembre de 2026  
**Manda:** decisión del dueño (Joshua), registrada en DESIGN.md §5.8.

| Variante | Antes | Ahora |
| --- | --- | --- |
| Confirmación | 4 s, se puede cerrar | **2 s**, se puede cerrar |
| Error | Hasta que se cierre | **4 s**, se puede cerrar |
| Por vencer | Hasta que se abra o cierre | **4 s**, se puede cerrar |
| Tarea abierta | Mientras aplique | **4 s**, se puede cerrar |
| Bloqueo | Mientras aplique | **4 s**, se puede cerrar |
| Sin conexión | Banda fija mientras dure | Igual: no es un aviso emergente |

La prueba del 30 de noviembre pedía que ningún aviso se quedara para siempre. DESIGN.md §5.8 dejaba error, por vencer, tarea abierta y bloqueo hasta pulsar «Cerrar». El dueño reemplaza esa regla: todos los avisos emergentes se cierran solos y conservan el botón «Cerrar».

En `app/globals.css`, `--mov-aviso-confirmacion` es 2000 ms y `--mov-aviso-estado` es 4000 ms. `avisar()` los lee. Si el token no está, el respaldo es el mismo valor.

Siguen vigentes estas dos reglas: no se apilan avisos con la misma variante y el mismo texto, y los avisos se cierran al cambiar de página.

El aviso es compacto (Sora 13 px, poco relleno, ancho máximo 20 rem, arriba de la vista) para no tapar el deslizador ni la barra inferior en 390 px.
