-- Crear y editar el checklist (P7/P15) inserta y borra filas en pasos
-- con el cliente autenticado. Marcar un paso sigue siendo solo RPC (P9):
-- authenticated no recibe UPDATE.

grant insert, delete on table public.pasos to authenticated;

create policy pasos_admin_inserta
  on public.pasos
  for insert
  to authenticated
  with check (
    (select private.es_admin())
    and exists (
      select 1
      from public.tareas as t
      where t.id = tarea
    )
  );

create policy pasos_admin_borra
  on public.pasos
  for delete
  to authenticated
  using ((select private.es_admin()));
