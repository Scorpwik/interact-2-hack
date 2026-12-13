# 14 · Pantallas de usuarios, estudiantes, perfil y completadas

**Paso:** P13 · **Rama:** `feat/ui-pantallas` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Filas, editor de disponibilidad, diálogo de confirmación, estados vacío y cargando, y las vistas de usuarios, estudiantes, perfil y completadas.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Super administrador fijo | R3 | `FilaUsuario` sin eliminar ni cambiar contraseña |
| Gestión de usuarios | M3, R4, R28 | `FormularioUsuarioVista` y `EditorDisponibilidad` |
| Panel de estudiantes | R36, M13 | `FilaEstudiante` con tareas y «Sin tareas» |
| Perfil y contraseña | R5, M2 | `PerfilVista` |
| Completadas | R34 | `CompletadasVista` solo lectura |
| Confirmación | DESIGN.md §5.6 | `DialogoConfirmar` sobre el dialog de shadcn |

## 3. Fuera de alcance

Acciones de servidor (P14). Horas que le quedan (SH5).

## 4. Diseño técnico

Props de `01-contratos-ui.md`. `EditorDisponibilidad` usa `bloques` y `onChange`. [SUPUESTO] `dias?: string[]` del prompt no está en el contrato; los días se escriben en el campo `dia`.

## 5. Casos y bordes

- `esSuperAdmin`: texto «Fijo · no se puede eliminar».
- `numTareas === 0`: «Sin tareas» en ámbar.

## 6. Supuestos y preguntas

- [SUPUESTO] `dias` opcional; se pide al contrato si hace falta.

## 7. Cómo se verifica

- `/catalogo` en 390 y 1280 px con teclado. lint, typecheck, build.

## 8. Pantallas

Wireframe: `docs/specs/14-ui-pantallas/wireframes/index.html`.

Capturas de «Usuarios, estudiantes, perfil y completadas» en `/catalogo`: `docs/specs/14-ui-pantallas/capturas/390.png` y `1280.png`. Las rutas reales (`/usuarios`, `/estudiantes`, `/perfil`, `/completadas`) usan estas vistas y piden sesión.

Comparación: el wireframe parte la pantalla en usuarios, ficha, perfil y completadas. En 390 px van en columna. En el marco de 1280 px el esquema las pone en dos columnas. La captura de 1280 px no: el catálogo sigue en una columna, con «Usuarios», la fila del super administrador («Fijo · no se puede eliminar») y el alta debajo. Las otras piezas de la sección quedan más abajo. «Sin tareas» del wireframe es el texto de R36 cuando `numTareas` es 0.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#10](https://github.com/Scorpwik/interact-2-hack/pull/10). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

