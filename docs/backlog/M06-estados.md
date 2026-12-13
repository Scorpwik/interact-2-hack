# M06 · Estados, marca «por vencer» y temporizador

## Historia

Como administrador y como estudiante, quiero ver en qué estado está cada tarea y cuánto le falta para vencer, para atender primero lo que se acaba.

## Reglas

R11, R12, R14, R15. Una tarea está en un solo estado. «Por vencer», «Urgente», «En edición» y «Fuera de hora» son marcas, no estados (R12). Avisar con la herramienta cerrada es Should (SH3), no este Must. La marca «fuera de hora» es [SUPUESTO S-38]. Que una tarea sin responsables, al entrar en «por vencer», solo avise a los administradores es [SUPUESTO S-39].

## Criterios

### Los cinco estados

**DADO** una tarea sin responsables y con la hora sin llegar **CUANDO** se calcula su estado **ENTONCES** es «Sin asignar» (R11).  
**DADO** al menos un responsable, ningún paso marcado y la hora sin llegar **ENTONCES** es «Pendiente» (R11).  
**DADO** al menos un paso marcado, sin completar y con la hora sin llegar **ENTONCES** es «En ejecución». Abrirla sin marcar nada no la pone en ejecución (R11, D-S-22).  
**DADO** que llegó su hora, desde el minuto exacto, y no está completada **ENTONCES** es «Vencida» (R11).  
**DADO** todos los pasos marcados, observaciones y la confirmación al deslizar **ENTONCES** es «Completada» (R11).

### Por vencer, dentro de la herramienta

**DADO** una tarea Sin asignar, Pendiente o En ejecución a la que le falta una hora o menos  
**CUANDO** entra en «por vencer»  
**ENTONCES** lleva esa marca (R12) y la herramienta avisa dentro de la herramienta a sus responsables y a los administradores (R14, M6).

### Temporizador

**DADO** una tarea que no está completada ni vencida  
**CUANDO** se muestra  
**ENTONCES** dice cuánto tiempo le queda para vencer (R15). Las horas son las de Ecuador continental (R10, S-21).

## Dónde está

Specs `04-estados.md` y `20-tiempo-real.md`. Pull requests [#2](https://github.com/Scorpwik/interact-2-hack/pull/2) y [#24](https://github.com/Scorpwik/interact-2-hack/pull/24).
