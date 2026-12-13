# M11 · Tablero de cumplimiento

## Historia

Como administrador, quiero un tablero con lo que está por vencer, lo vencido y lo completado, para ver el cumplimiento del staff sin abrir tarea por tarea.

## Reglas

R30, R31, R32, R33. El porcentaje además de «3 de 5» es Could (CO1) y no se construyó. Ordenar por lugar es Could (CO2): está construido y no es parte de este Must. Que el estado se muestre con color y con nombre es [SUPUESTO S-31]. El orden por defecto con las pendientes primero es la decisión D-S-32 frente a N-21.

## Criterios

### La tarjeta

**DADO** el administrador en el tablero, que es su página principal  
**CUANDO** mira una tarea  
**ENTONCES** ve una tarjeta con el estado en color y con nombre, el temporizador, el lugar, los responsables, el avance en pasos («3 de 5») y las marcas que tenga: por vencer, urgente, en edición (R30, N-05).

### Orden por defecto

**DADO** tareas en varios estados  
**CUANDO** abre el tablero sin cambiar el orden  
**ENTONCES** los grupos van así: Pendientes, Vencidas, Por vencer, En ejecución, Sin asignar, Terminadas (R31, D-S-32). Cada tarea aparece en un solo grupo. Una por vencer va en «Por vencer», no repetida en Pendientes (R31).

### Filtro y otros órdenes

**DADO** el panel de orden  
**CUANDO** el administrador elige  
**ENTONCES** puede ordenar por cercanía al vencimiento, de la más reciente a la más antigua, o por estado, y puede filtrar «por vencer» (R32, N-07, N-08).

### Totales

**DADO** el tablero  
**CUANDO** se mira el resumen  
**ENTONCES** muestra cuántas tareas hay en cada estado, incluidas las ejecutadas y las pendientes (R33, N-06).

## Dónde está

Specs `12-ui-tablero.md`, `13-tablero.md` y `21-tablero-panel.md`. Pull requests [#18](https://github.com/Scorpwik/interact-2-hack/pull/18), [#21](https://github.com/Scorpwik/interact-2-hack/pull/21) y [#25](https://github.com/Scorpwik/interact-2-hack/pull/25).
