# M10 · Reasignar una tarea vencida

## Historia

Como administrador, quiero reasignar una tarea vencida con una hora nueva, para que el trabajo no se quede muerto después de la hora.

## Reglas

R25, D-S-30. Reabrir una completada es Should (SH4, R26), no este Must.

## Criterios

### Hora nueva obligatoria

**DADO** una tarea vencida  
**CUANDO** el administrador intenta reasignarla sin una hora de vencimiento nueva  
**ENTONCES** no se guarda (R25).

### Se conservan los pasos

**DADO** una tarea vencida con pasos ya marcados  
**CUANDO** el administrador pone una hora nueva y, si quiere, cambia los responsables  
**ENTONCES** los pasos marcados siguen, y la tarea toma el estado que le toca según R11 (R25).

## Dónde está

Specs `18-asignacion-urgentes.md` y `28-ui-reasignacion-historial.md`. Pull requests [#23](https://github.com/Scorpwik/interact-2-hack/pull/23) y [#21](https://github.com/Scorpwik/interact-2-hack/pull/21).
