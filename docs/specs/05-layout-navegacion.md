# 05 · Navegación, login visual y aviso sin conexión

**Paso:** P4 · **Rama:** `feat/layout-navegacion` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Marco de navegación por perfil, vista de inicio de sesión y banda fija sin conexión, presentacionales, con las props de `01-contratos-ui.md`.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Destinos por perfil | DESIGN.md §5.11 | Estudiante: Mis tareas, Completadas, Perfil. Administrador: Tablero, Tareas, Estudiantes, Usuarios |
| Rutas | Anexo A | `/mis-tareas`, `/completadas`, `/perfil`, `/tablero`, `/tareas`, `/estudiantes`, `/usuarios` |
| Sin internet | PRD R19, M14, D-11 · DESIGN.md §5.8 | `BandaSinConexion` con el texto exacto |
| Login | R1, R37, W1 | `LoginVista` con correo, contraseña, «Entrar», error; sin registro |
| Sin scroll horizontal | D-15 | Barra superior con wrap; `min-w-0` |

## 3. Fuera de alcance

Proteger rutas (P5 ya lo hace). Conectar `LoginVista` en `app/(auth)/login` lo hace Joshua (no se edita esa carpeta).

## 4. Diseño técnico

| Pieza | Props | Notas |
| --- | --- | --- |
| `MarcoApp` | `rol; destinoActivo; nombreUsuario; accionCerrarSesion; children` | Barra inferior ≤768 px; superior en escritorio |
| `useEnLinea` | `boolean` | `navigator.onLine` + eventos `online`/`offline` |
| `BandaSinConexion` | `visible` | Texto exacto, `role="status"`, borde inferior ámbar 4 px, fija arriba |
| `LoginVista` | `accion; error?; cargando?` | Botón primario 56 px en celular |

Activo: texto blanco y punto lima. Inactivo: blanco 64 %. Ícono lucide 24 px. Área táctil 48 px.

## 5. Casos y bordes

- Sin conexión: banda visible; el hook pasa a `false`.
- Destino activo coincide con `destinoActivo`.
- Login con `error`: aviso con ícono.

## 6. Supuestos y preguntas

- [SUPUESTO] `destinoActivo` usa las claves `mis-tareas`, `completadas`, `perfil`, `tablero`, `tareas`, `estudiantes`, `usuarios`.
- Pregunta: Joshua debe usar `LoginVista` en `app/(auth)/login/page.tsx`.

## 7. Cómo se verifica

- `/catalogo` en 360, 390 y 1280 px, con teclado e interruptor de sin conexión.
- lint, typecheck, test, build.

## 8. Pantallas

Wireframe: `docs/specs/05-layout-navegacion/wireframes/index.html`.

Capturas de la ruta real `/login`: `docs/specs/05-layout-navegacion/capturas/login-390.png` y `login-1280.png`. La banda y las barras, en el catálogo («Navegación y sin conexión»): `nav-390.png` y `nav-1280.png`.

Comparación: el wireframe apila la banda «Sin conexión», el bloque de correo y contraseña, y la barra inferior. `/login` muestra ese bloque de entrar, con la marca y los tokens de DESIGN.md, sin la banda (la banda aparece al perder la red). En 390 px y en 1280 px el formulario sigue en una columna, como el bloque único del wireframe. La barra inferior del catálogo lleva Mis tareas, Completadas y Perfil, que es el pie del wireframe.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `app/(auth)/login` | Lo nombra esta spec |
| `app/(auth)/login/page.tsx` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#7](https://github.com/Scorpwik/interact-2-hack/pull/7). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

