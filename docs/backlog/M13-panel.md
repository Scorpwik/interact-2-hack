# M13 · Panel de estudiantes

## Historia

Como administrador, quiero ver quién no tiene tareas, cuántas tiene cada estudiante y su disponibilidad, para repartir el siguiente encargo sin adivinar.

## Reglas

R36, N-17, N-18. Las horas que le quedan en el día (R29, SH5) y el historial de completadas (SH6) están construidos y no son este Must.

## Criterios

### Carga y disponibilidad

**DADO** el administrador en el panel  
**CUANDO** mira un estudiante  
**ENTONCES** ve cuántas tareas tiene y su disponibilidad (R36).

### Sin tareas

**DADO** un estudiante sin ninguna tarea  
**CUANDO** el administrador mira el panel  
**ENTONCES** se ve que no tiene tareas (R36, N-17).

## Dónde está

Specs `14-ui-pantallas.md` y `21-tablero-panel.md`. Pull requests [#10](https://github.com/Scorpwik/interact-2-hack/pull/10) y [#25](https://github.com/Scorpwik/interact-2-hack/pull/25).
