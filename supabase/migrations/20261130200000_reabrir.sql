-- Reabrir una tarea completada (R26 / S-44).

alter table public.tareas
  add column if not exists reabierta_por uuid references public.perfiles (id) on delete set null,
  add column if not exists reabierta_en timestamptz;

create or replace function public.reabrir_tarea(p_tarea uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_completada timestamptz;
begin
  if v_uid is null or not private.es_admin() then
    raise exception 'Solo un administrador puede reabrir.';
  end if;

  select tareas.completada_en
    into v_completada
  from public.tareas as tareas
  where tareas.id = p_tarea
  for update;

  if not found then
    raise exception 'Esa tarea no existe.';
  end if;

  if v_completada is null then
    raise exception 'Solo se reabren las tareas completadas.';
  end if;

  update public.tareas as tareas
  set
    completada_por = null,
    completada_en = null,
    completada_por_nombre = null,
    fuera_de_hora = false,
    reabierta_por = v_uid,
    reabierta_en = now()
  where tareas.id = p_tarea;
end;
$$;

revoke all on function public.reabrir_tarea(uuid) from public;
grant execute on function public.reabrir_tarea(uuid) to authenticated;
