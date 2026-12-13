---
name: siguiente-spec
description: Toma el siguiente paso pendiente de Interact2Hack, crea la rama desde main y escribe la spec con la plantilla antes de programar. Usar cuando pidan la siguiente spec, el siguiente paso o /siguiente-spec.
---

# Siguiente spec

Trabaja el siguiente paso de Interact2Hack. El PRD dice qué hace, DESIGN.md cómo se ve y la spec cómo se construye. No inventes requisitos.

## 1. Qué leer, en este orden

1. `AGENTS.md` entero.
2. `docs/plan/estado.md`: la primera línea que diga `— pendiente`. Si no hay ninguna, `docs/backlog/README.md`: la primera historia sin spec.
3. El paso en `docs/plan/PLAN.md` (rama, carpetas, criterios) si el pendiente viene del plan.
4. `docs/specs/README.md` (la plantilla) y las specs de las que depende. Siempre `00-arquitectura.md` y `01-contratos-ui.md`.
5. En `docs/prd/PRD.md`, solo las reglas R# que el paso cubre.
6. Si el paso tiene pantallas, `DESIGN.md` (sección 8 incluida) antes de escribir o tocar interfaz.

## 2. Qué hacer

1. Comprueba que estás en `main` limpio y al día (`git checkout main && git pull`). Nunca trabajes en `main`.
2. Crea la rama que dice el plan. Si el trabajo sale del backlog y no del plan, la rama es `spec/NN-slug`, con el número siguiente libre en `docs/specs/`.
3. Escribe `docs/specs/NN-slug.md` con la plantilla, citando las R# y los D-##. Lo que el PRD no define se marca `[SUPUESTO]` con la R# o el S-xx más cercano.
4. Commit `docs(specs): …` en español, en minúscula y sin punto final.
5. Recién ahí programa, y solo en las carpetas del paso. Si hace falta tocar otra, detente y dilo en el PR.
6. Antes de abrir el PR, usa la skill `revision-adversarial` y corre `npm run lint && npm run typecheck && npm test && npm run build`.

## 3. Qué no hacer

- No inventes comportamiento, textos ni pantallas.
- No leas ni edites `.env*`.
- No agregues dependencias a `package.json`.
- No corras `/impeccable init` ni `/impeccable document`.
- No crees `CLAUDE.md`, `.claude/` ni `.mcp.json`. Este proyecto usa `.cursor/` y `.agents/`.
