# 34 · Wireframes y capturas

**Paso:** entrega final · **Rama:** `spec/34-wireframes-capturas` · **Dueño:** Raymond Portilla · **Estado:** implementada

## 1. Objetivo

Agregar la sección «Pantallas» a las specs de interfaz, con un wireframe en gris a 390 px y 1280 px y las capturas de la pantalla real para compararlas.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Wireframes de cada spec con sección «Pantallas» | Rúbrica 2.3 | `docs/specs/NN-slug/wireframes/index.html` |
| Capturas comparadas con el wireframe | Rúbrica 2.4 | `docs/specs/NN-slug/capturas/` y el párrafo de comparación |

Specs: 03, 05, 07, 10, 12, 14, 28 y 29. Son las de interfaz que dibujan una pantalla. 17 (PWA) no tiene pantalla propia.

## 3. Fuera de alcance

- El wireframe no copia DESIGN.md. Va en gris a propósito, para que se vea la estructura y no la marca.
- Las rutas con sesión (`/tablero`, `/tareas/nueva`, `/tarea/[id]`, `/usuarios`, `/mis-tareas`) se capturan en `/catalogo`, que monta la misma vista con datos de ejemplo. `/login` y la sección de recuperar sí se capturan en la ruta o en el catálogo, como dice cada spec.
- No se redibuja `docs/diseno/bocetos.html`. El wireframe sale de la estructura que esa spec ya describe.

## 4. Diseño técnico

Cada `index.html` es estático: un marco de 390 px y otro de 1280 px, con los bloques de esa pantalla (barra, campos, tarjetas, pista). Sin JavaScript y sin los colores del brandboard.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Se abre el HTML de 12 | Se ven totales, filtro y dos tarjetas. En el marco ancho, las tarjetas van en dos columnas |
| Se lee la spec 29, punto 3 | Sigue diciendo que no existía `/recuperar`. La sección 8 aclara que la ruta ya existe |

## 6. Supuestos y preguntas

- [SUPUESTO] Un HTML en gris cumple «wireframe» de la rúbrica. No pide Figma ni una herramienta concreta.
- [SUPUESTO] La captura del catálogo vale como verificación de la vista, porque `components/pantallas/` es la misma que usan las rutas. La spec 01 lo fija así.

## 7. Cómo se verifica

1. Los ocho HTML abren y muestran dos marcos, de 390 px y de 1280 px.
2. Cada spec de la lista tiene sección 8, con la comparación.
3. Las capturas salen del navegador, en esos dos anchos, de `/catalogo` (ancla de la sección) y de `/login`.
4. `npm run typecheck && npm test && npm run build`. Lint en rojo hasta el PR #48.
