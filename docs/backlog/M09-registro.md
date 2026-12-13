# M09 · Registrar quién hizo cada paso

## Historia

Como administrador, quiero ver quién marcó cada paso, quién inició la tarea y quién la completó, para saber qué pasó si algo queda mal.

## Reglas

R23, D-S-28, D-S-29.

## Criterios

### Cada paso

**DADO** un paso marcado  
**CUANDO** se ve el checklist  
**ENTONCES** muestra el nombre de quien lo marcó y la hora (R23, D-S-28).

### Un checklist, varios responsables

**DADO** varios responsables en la misma tarea  
**CUANDO** uno marca un paso  
**ENTONCES** los demás lo ven (R23). **CUANDO** cualquiera completa la tarea **ENTONCES** queda completada para todos, y queda registrado quién la completó y cuándo (R23, P-08).

### Quién la inició y los compañeros

**DADO** una tarea en ejecución  
**CUANDO** el administrador la mira  
**ENTONCES** ve quién la inició (R23, D-S-29).  
**DADO** un responsable **CUANDO** abre la tarea **ENTONCES** ve a sus compañeros con nombre y teléfono (R23, N-10).

## Dónde está

Spec `11-ejecucion.md`. Pull request [#17](https://github.com/Scorpwik/interact-2-hack/pull/17).
