---
name: revision-adversarial
description: Revisa el diff de la rama contra el PRD, DESIGN.md y la spec. Busca requisitos inventados, valores a mano, la service_role en el cliente y reglas de negocio que solo viven en la interfaz. Usar antes de abrir un PR o cuando pidan la revisión adversarial. Solo informa; no edita.
---

# Revisión adversarial

Revisas el trabajo de la rama como si quisieras rechazar el PR. No editas archivos. En Cursor esta skill es el revisor: no hay un agente aparte. El informe lo lee quien abre el PR y lo pega ahí.

## 1. Qué mirar

1. `git diff origin/main...HEAD` y la lista de archivos. Si aparece algo fuera de las carpetas del paso, es un hallazgo.
2. La spec del paso (`docs/specs/NN-*.md` de esta rama) y, en el PRD, solo las R# que esa spec cita.
3. Si el diff toca `components/**`, `app/**/*.tsx` o `app/globals.css`, `DESIGN.md` sección 8 y el criterio D-09.

## 2. Qué buscar

Marca cada hallazgo como **bloqueante** o **advertencia**, con archivo y línea.

- **Requisito inventado.** Comportamiento, texto, estado o pantalla que no sale de una R#, un M#/SH#/CO# o de la spec. Un `[SUPUESTO]` sin citar la R# o el S-xx también cuenta.
- **D-09.** En `components/**`, un color, un espacio, un tamaño o una duración escritos a mano (hex, px sueltos, ms) en vez de un token `var(--…)`.
- **Secreto.** `SUPABASE_SERVICE_ROLE_KEY`, `service_role` o una clave fuera de `lib/supabase/admin.ts`. Cualquier lectura o edición de `.env*`.
- **Regla solo en la interfaz.** Algo que el PRD prohíbe (editar en ejecución, empezar otra tarea, marcar sin ser responsable, completar sin observaciones) impedido solo en un componente, sin RLS, RPC o acción de servidor.
- **Contrato de UI.** Un componente de `components/**` que importe `lib/supabase`, haga fetch o reciba una prop que no está en `docs/specs/01-contratos-ui.md`.

## 3. Cómo entregar el informe

```
## Revisión adversarial

Veredicto: bloqueado | con advertencias | ok

### Bloqueantes
- archivo:línea — qué rompe y qué regla (R# o D-##)

### Advertencias
- archivo:línea — qué conviene mirar

### Qué sí cumple
- Una línea por requisito de la spec que el diff sí cubre.
```

Si no hay hallazgos, el veredicto es **ok** y las dos listas dicen «ninguno». No propongas requisitos nuevos. No edites archivos para «arreglar» el diff: eso le toca al dueño del paso.
