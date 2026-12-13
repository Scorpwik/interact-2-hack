# 30 · Harness en Cursor

**Paso:** entrega final · **Rama:** `spec/30-harness` · **Dueño:** Raymond Portilla · **Estado:** implementada

## 1. Objetivo

Dejar por escrito el flujo que el equipo ya usa en Cursor: la siguiente spec, la revisión adversarial y dos hooks (formato al editar, recordatorio al parar). No se agrega Claude Code, porque en este proyecto no se usó.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Harness con proyecto, stack, convenciones y reglas | Rúbrica 2.2 | `AGENTS.md`, que Cursor carga |
| Leer `DESIGN.md` antes de una tarea visual | Rúbrica 2.2 | `AGENTS.md` sección 1 y regla 2; la regla `.cursor/rules/10-interfaz.mdc` ya lo aplica en la interfaz |
| Skill del flujo, por ejemplo `/siguiente-spec` | Rúbrica 2.2 | `.cursor/skills/siguiente-spec/SKILL.md` |
| Revisión adversarial | Rúbrica 2.2 y 2.4 | `.cursor/skills/revision-adversarial/SKILL.md` |
| Hooks de formato y de revisión | Rúbrica 2.2 | `.cursor/hooks.json` |
| Equivalente de skills, agentes y hooks | Decisión del equipo, 13-dic | `.cursor/skills/` y `.cursor/hooks/`. Las skills de terceros siguen en `.agents/skills/` |

## 3. Fuera de alcance

- No hay `CLAUDE.md` ni `.claude/`: el equipo no usó Claude Code. El harness es `AGENTS.md` más `.cursor/` y `.agents/`.
- No hay `.mcp.json`: no se conectó el tablero de Trello. El avance está en `docs/plan/estado.md`.
- No se editan las skills de `.agents/` (se actualizan con `npx skills update`).
- No se toca código de la aplicación, salvo un arreglo mínimo para que `npm run lint` pase: en `main` ya fallaba `components/ui-i2h/IndicadorCumplimiento.tsx` (`react-hooks/set-state-in-effect`). El archivo es de esta carpeta (`components/ui-i2h/`). Queda un aviso en `lib/ejecucion/motivo.ts` (`_observacion` sin usar): es de Joshua y este paso no lo edita.

## 4. Diseño técnico

| Archivo | Qué hace |
| --- | --- |
| `.cursor/skills/siguiente-spec/SKILL.md` | Toma el siguiente paso pendiente, crea la rama y escribe la spec con la plantilla |
| `.cursor/skills/revision-adversarial/SKILL.md` | Revisa el diff contra el PRD, DESIGN.md y la spec. Solo informa; no edita |
| `.cursor/hooks/formato.sh` | En `afterFileEdit`, corre `npx eslint --fix` si el archivo es de código |
| `.cursor/hooks/cierre.sh` | En `stop`, recuerda la revisión adversarial y las cuatro verificaciones, una sola vez |
| `.cursor/hooks.json` | Engancha los dos scripts |
| `AGENTS.md` | Entrega final, lectura de DESIGN.md y la sección de estas skills y hooks |

`AGENTS.md` es base del proyecto (dueño compartido con Joshua). Este paso lo toca porque el harness es ese archivo. Se avisa en el PR.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Se pide `/siguiente-spec` y hay una línea `— pendiente` | Crea la rama del plan desde `main` y la spec con la plantilla, antes de programar |
| No hay pasos pendientes | Mira `docs/backlog/README.md` y toma la primera historia sin spec |
| Se pide la revisión adversarial | Informe con bloqueantes, advertencias o «ok», sin editar archivos |
| Se edita un `.ts` o `.tsx` | El hook corre `eslint --fix` sobre ese archivo y sale 0 |
| Se edita un `.md` | El hook no corre ESLint |
| El agente para | El hook recuerda las verificaciones. Si ya hubo un recordatorio en el mismo cierre, no lo repite |
| Alguien pide archivos de Claude Code o Trello | No se crean |

## 6. Supuestos y preguntas

- [SUPUESTO] La rúbrica nombra `CLAUDE.md` y `.claude/` como ejemplo del harness. El equipo usó Cursor, así que el equivalente es `AGENTS.md`, `.cursor/` y `.agents/` (decisión del 13-dic, sobre la rúbrica 2.2).
- [SUPUESTO] El hook de `stop` recuerda y no bloquea. Quien verifica antes del PR es la persona (AGENTS.md sección 7). `loop_limit` 1 evita que el recordatorio se repita.

## 7. Cómo se verifica

1. No quedan `CLAUDE.md` ni `.claude/`.
2. `python3 -m json.tool .cursor/hooks.json` termina sin error.
3. Los dos scripts tienen shebang, permiso de ejecución, y `node` está en el PATH (el proyecto pide Node 22).
4. Un JSON de prueba con `file_path` de un `.md` no llama a ESLint. El de `stop` con `loop_count` 0 devuelve `followup_message`, y con `loop_count` 1 devuelve `{}`.
5. `npm run lint && npm run typecheck && npm test && npm run build` pasan. Este paso no cambia código de la app.
6. Revisión adversarial del diff antes de abrir el PR.
