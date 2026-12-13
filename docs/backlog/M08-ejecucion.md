# M08 · Marcar pasos y confirmar la ejecución

## Historia

Como responsable, quiero marcar los pasos en cualquier orden y confirmar la tarea deslizando, para cerrar el encargo sin perder el avance si salgo y vuelvo.

## Reglas

R9, R16, R17, R18, R20, R24. Sin internet es M14 (R19). Qué cuenta como «tarea abierta» y que la urgente no sea excepción es [SUPUESTO S-41]. Basta una observación de cualquier responsable para completar: [SUPUESTO S-40]. «Estar dentro» al vencer es tenerla abierta en pantalla: [SUPUESTO S-43].

## Criterios

### Pasos en cualquier orden

**DADO** una tarea con varios pasos  
**CUANDO** un responsable marca uno que no es el primero  
**ENTONCES** queda marcado y guardado en ese momento (R9, R17). Puede salir y volver sin perderlo (R17).

### Una abierta a la vez

**DADO** una tarea en ejecución en la que esa persona marcó al menos un paso  
**CUANDO** intenta empezar otra, aunque sea urgente  
**ENTONCES** no puede, y la herramienta le dice por qué (R17, D-S-26, S-41).

### Desmarcar

**DADO** un paso marcado en una tarea que no está completada  
**CUANDO** un responsable lo desmarca  
**ENTONCES** queda desmarcado (R18, D-S-27). Si quedan cero pasos y la hora no ha llegado, vuelve a «Pendiente». Si ya venció, sigue «Vencida» (R18).

### Completar

**DADO** todos los pasos marcados y una observación escrita  
**CUANDO** un responsable desliza para completar  
**ENTONCES** la tarea queda «Completada» (R16, D-S-24).  
**DADO** que falta un paso o la observación **CUANDO** intenta completar **ENTONCES** no se completa (R16).

### Observaciones

**DADO** un responsable dentro de la tarea  
**CUANDO** escribe una observación  
**ENTONCES** queda guardada con su autor, y la ven los responsables y los administradores (R20).

### Terminar una vencida

**DADO** un responsable con la tarea abierta en pantalla cuando llega la hora  
**CUANDO** la termina  
**ENTONCES** queda «Completada», con la marca «fuera de hora» (R24, D-S-08, S-38). Si salió antes, ya no puede completarla hasta que la reasignen (R24, S-43).

## Dónde está

Specs `10-ui-tarea.md`, `11-ejecucion.md` y `19-reglas-ejecucion.md`. Pull requests [#15](https://github.com/Scorpwik/interact-2-hack/pull/15), [#17](https://github.com/Scorpwik/interact-2-hack/pull/17) y [#19](https://github.com/Scorpwik/interact-2-hack/pull/19).
