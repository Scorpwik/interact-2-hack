# 15 · Gestión de usuarios, disponibilidad y contraseñas

**Paso:** P14 · **Rama:** `feat/usuarios` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

El administrador crea, edita y elimina usuarios con disponibilidad, y se cambian contraseñas con la regla del super administrador. El panel de estudiantes muestra tareas y horario del día.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Cuentas solo las crea un admin | PRD R1, R4 | `crearUsuario` con Auth admin y contraseña que escribe el admin |
| Dos perfiles | PRD R2 | `rol` admin o estudiante |
| Super administrador fijo | PRD R3 | No se elimina ni se le cambia el rol ni la contraseña desde otro usuario |
| Contraseña propia | PRD R5 | `cambiarMiContrasena` |
| Admin cambia la de otros | PRD R5 | `cambiarContrasenaDe`, rechaza super admin |
| Borrar estudiante | PRD R6, S-37 | Se copian nombres en tareas/pasos; se borra el usuario de Auth (cascade quita responsables) |
| Disponibilidad | PRD R28 | Tabla `disponibilidades` |
| Panel | PRD R36 | `/estudiantes` con número de tareas y horario del día |

## 3. Fuera de alcance

Enviar credenciales por correo (P25). Recuperar contraseña (P25). Historial y horas que le quedan (P23). Reasignación (P17).

## 4. Diseño técnico

`lib/usuarios/acciones.ts` usa `crearClienteAdmin()` solo en servidor. Acciones devuelven `ResultadoAccion` con mensaje para el aviso.

Rutas: `/usuarios`, `/usuarios/nuevo`, `/usuarios/[id]/editar`, `/usuarios/[id]/contrasena`, `/estudiantes`, `/perfil`.

Al eliminar: se rellenan `iniciada_por_nombre`, `completada_por_nombre` y `marcado_por_nombre` si estaban vacíos, y se llama `auth.admin.deleteUser`. Los responsables caen en cascada (R6).

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Crear con datos | Usuario entra con ese correo y contraseña |
| Borrar super admin | «No se puede eliminar al super administrador.» |
| Cambiar contraseña del super admin (otro) | «Nadie más puede cambiar la contraseña del super administrador.» |
| Borrar estudiante con tareas | Sigue el nombre en lo marcado; deja de ser responsable |

## 6. Supuestos y preguntas

- [SUPUESTO R4] Contraseña de al menos 8 caracteres.
- [SUPUESTO R36] El número de tareas cuenta las no completadas donde es responsable.
- Pregunta para el equipo: ninguna.

## 7. Cómo se verifica

- Intentar borrar o cambiar la contraseña del super administrador: rechazado.
- Eliminar un estudiante con tareas: R6.
- lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `lib/usuarios/acciones.ts` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#22](https://github.com/Scorpwik/interact-2-hack/pull/22). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

