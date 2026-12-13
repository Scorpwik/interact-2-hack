# 32 · Lo que dijo el cliente el 2 de diciembre

**Paso:** entrega final · **Rama:** `spec/32-cliente-prd` · **Dueño:** Raymond Portilla · **Estado:** implementada

## 1. Objetivo

Dejar por escrito que el cliente aprobó la herramienta como estaba, y actualizar el PRD: qué se confirmó, qué cambió (nada) y qué sigue abierto.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Nota de la demo del 2 de diciembre | Rúbrica 2.4 | `docs/cliente/demo-2-dic.md` |
| PRD con lo confirmado, lo que cambió y lo abierto | Rúbrica 2.3 | Sección 8.5 |
| Quitar ⚠ y [SUPUESTO] donde la aprobación cierra la regla | Plan de esta entrega | R1, R4, R10, R17, R18, R24, R27, R28, R31, SH3, SH4 |

## 3. Fuera de alcance

- No se cambia código. El cliente no pidió cambios.
- No se cierran los S-xx que no se le preguntaron (siguen en 8.2). S-44 se queda: se confirmó el sí de reabrir, no el detalle de cómo queda la tarea.
- S-45 se queda abierto: las ocho preguntas no definieron qué significa «disponible» más allá de la excepción de las urgentes.

## 4. Diseño técnico

| Archivo | Qué cambia |
| --- | --- |
| `docs/cliente/demo-2-dic.md` | Las ocho preguntas, la respuesta «aprobado» y la frase de que no pidió cambios |
| `docs/prd/PRD.md` | Reglas, 8.1, 8.2, 8.3, 8.5 y la tabla de trazabilidad |

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Alguien lee R24 | Ya no tiene ⚠. Dice que el cliente confirmó terminarla si está dentro |
| Alguien lee 8.2 | No aparecen S-05, S-21, S-38, S-41 ni S-43 |
| Alguien busca un cambio de alcance | 8.5 dice «Qué cambió: nada» |

## 6. Supuestos y preguntas

- [SUPUESTO] «Aprobado» es la respuesta que el equipo registró el 13 de diciembre: el cliente no pidió cambios sobre las ocho preguntas de la sección 8.4. No hay una transcripción literal en el repo. Si más adelante aparece una nota distinta, manda esa nota y esta spec se corrige.

## 7. Cómo se verifica

1. `docs/cliente/demo-2-dic.md` tiene las ocho filas y cierra con que no pidió cambios.
2. El PRD, sección 8.5, tiene las tres listas.
3. `rg "⚠" docs/prd/PRD.md` ya no marca R24, R31, R28, R1 ni el desmarcar. El ⚠ que queda en R11 (ejecución al marcar, no al abrir) no se le preguntó el 2-dic.
4. `npm run typecheck && npm test && npm run build`. El lint de esta rama sigue en rojo por el indicador, arreglado en el PR #48.
