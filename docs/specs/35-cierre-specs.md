# 35 · Cierre de las specs

**Paso:** entrega final · **Rama:** `spec/35-cierre-specs` · **Dueño:** Raymond Portilla · **Estado:** implementada

Esta rama sale de `spec/34-wireframes-capturas`, porque las dos tocan las specs de interfaz. El pull request va contra esa rama. A `main` entra después de la 34.

## 1. Objetivo

Cerrar las specs 00 a 29 con la tabla de archivos, los resultados y los pendientes, y dejar eso en la plantilla.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Tabla de archivos, resultados y pendientes en cada spec | Rúbrica 2.3 | Al final de `00` a `29` |
| Plantilla al día | `docs/specs/README.md` | Secciones 8, 9 y 10 |

## 3. Fuera de alcance

- No se reescribe el diseño técnico de cada spec.
- Las specs 30 a 33 están en otros pull requests. El índice las nombra; sus archivos entran cuando se mergeen.
- `docs/deuda-tecnica.md` está en el PR #51. Los pendientes enlazan ahí.

## 4. Diseño técnico

| Archivo | Qué cambia |
| --- | --- |
| `docs/specs/00-arquitectura.md` … `29-ui-recuperar-avisos.md` | Tres secciones al final. No existe la 27. |
| `docs/specs/README.md` | Índice y plantilla |

La tabla de archivos sale de las rutas que la propia spec ya nombra entre comillas invertidas. Si no nombra ninguna, la fila lo dice y manda a la sección 4. No se inventan archivos.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Spec 02 | La tabla cita la migración de privilegios que el texto ya nombra. El pendiente es el correo visible por RLS |
| Spec 26 | El pendiente dice que CO1 no se construyó y CO2 sí |
| Spec 10 | No nombra una ruta de código. La fila manda a la sección 4. El PR es el #15 |

## 6. Supuestos y preguntas

- [SUPUESTO] El número de pull request es el que `gh` mostró mergeado para la rama del encabezado de cada spec. P10 y P31 entraron en el PR #21 (integración de la interfaz).

## 7. Cómo se verifica

1. Cada spec de 00 a 29, salvo la 27 que no existe, termina con Tabla de archivos, Resultados y Pendientes.
2. La plantilla de `docs/specs/README.md` tiene las secciones 8, 9 y 10.
3. `npm run typecheck && npm test && npm run build`. Lint en rojo hasta el PR #48.
