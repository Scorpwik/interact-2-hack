# 19 · Una tarea abierta a la vez y terminar una vencida

**Paso:** P18 · **Rama:** `feat/reglas-ejecucion` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Impedir que una persona empiece otra tarea mientras tiene una abierta (R17) y permitir completar una vencida solo si sigue dentro de ella (R24).

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Una tarea abierta | PRD R17, S-41, M8 | `marcar_paso` rechaza marcar en otra tarea |
| Fin de la restricción | PRD R17 | Al completar, vencer, dejar de ser responsable, reasignar o eliminar |
| Desmarcar el último paso | PRD R18 | Devuelve Pendiente o deja Vencida (la vista); no toca `iniciada_*` |
| Terminar vencida si está dentro | PRD R24, S-38, S-43 | Presencia continua desde antes de `vence_en` y latido ≤ 2 min |
| Aviso | DESIGN.md §5.8 | «Termina "Nombre" antes de empezar otra tarea.» + «Ir a esa tarea» |

## 3. Fuera de alcance

Reasignar (P17). Reabrir (P24). Tiempo real (P19).

## 4. Diseño técnico

**Tarea abierta** (S-41): no completada, `now() < vence_en`, al menos un paso marcado **por esa persona**. Equivale a En ejecución en la que esa persona marcó.

**Estar dentro** (S-43): fila en `presencias` con `desde < vence_en` y `ultimo_latido >= now() - 2 minutes`. El detalle llama `registrar_presencia` al abrir y cada minuto. Si el latido se corta más de 2 min, `desde` se reinicia y ya no cubre el vencimiento.

### `presencias`

| Columna | Tipo |
| --- | --- |
| tarea | uuid PK, FK tareas cascade |
| perfil | uuid PK, FK perfiles cascade |
| desde | timestamptz |
| ultimo_latido | timestamptz |

RLS activa. Nadie escribe por tabla. RPC `registrar_presencia(p_tarea uuid)` (responsable).

### Cambios a RPC de P9

`marcar_paso`: si `p_marcado` y existe otra tarea abierta del usuario, `raise exception` con el mensaje de DESIGN.md y `DETAIL` = id de esa tarea.

`completar_tarea`: si `now() >= vence_en`, exige presencia continua; si no, «Ya no puedes completar esta tarea. Un administrador tiene que reasignarla.» Si sí, `fuera_de_hora = true`.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Marca un paso en B con A abierta | Error + enlace a A |
| Marca otro paso en A | Ok |
| Desmarca en B | Ok (R18) |
| A vence | Puede empezar B |
| Completa vencida con presencia | Completada, Fuera de hora |
| Completa vencida sin presencia | Rechazada |

## 6. Supuestos y preguntas

- [SUPUESTO S-43] Latido cada minuto; ventana de 2 min.
- [SUPUESTO R24] Mensaje si ya no está dentro: el de la sección 4.
- [SUPUESTO] Urgentes no son excepción (S-41).
- Pregunta para el equipo: ninguna.

## 7. Cómo se verifica

- Dos tareas del mismo estudiante: al marcar la segunda, el aviso y «Ir a esa tarea».
- Tarea abierta que vence: completar queda Fuera de hora. Si se sale más de 2 min, ya no.
- lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#19](https://github.com/Scorpwik/interact-2-hack/pull/19). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

