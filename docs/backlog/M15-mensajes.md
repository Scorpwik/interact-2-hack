# M15 · Mensaje en cada acción importante

## Historia

Como cualquier usuario, quiero un mensaje breve cuando una acción sale bien o sale mal, para saber si el encargo quedó guardado.

## Reglas

R37, D-S-11. Las acciones son: iniciar sesión, guardar, marcar, completar, asignar, reasignar, reabrir y eliminar (R37). Reabrir es Should (SH4); si se usa, también muestra mensaje.

## Criterios

### Confirmación

**DADO** una de esas acciones  
**CUANDO** termina bien  
**ENTONCES** la herramienta muestra un mensaje breve de confirmación (R37).

### Error

**DADO** una de esas acciones  
**CUANDO** no se puede hacer  
**ENTONCES** muestra un mensaje de error, listo para el aviso, y no un fallo crudo (R37). Las acciones de servidor devuelven ese mensaje; no lo lanzan al cliente (AGENTS.md, sección 5).

## Dónde está

El mensaje es de cada acción, no de una sola spec. Specs `05-layout-navegacion.md`, `08-crear-tarea.md` y `11-ejecucion.md`, entre otras. Pull requests [#7](https://github.com/Scorpwik/interact-2-hack/pull/7), [#16](https://github.com/Scorpwik/interact-2-hack/pull/16), [#17](https://github.com/Scorpwik/interact-2-hack/pull/17) y [#42](https://github.com/Scorpwik/interact-2-hack/pull/42).
