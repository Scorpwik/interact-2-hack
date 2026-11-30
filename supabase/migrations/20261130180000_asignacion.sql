-- Asignación de urgentes (R27) y reasignación de vencidas (R25).

create or replace function public.asignar_todos_estudiantes(p_tarea uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not private.es_admin() then
    raise exception 'Solo un administrador puede marcar una tarea urgente.';
  end if;

  if not exists (select 1 from public.tareas as tareas where tareas.id = p_tarea) then
    raise exception 'Esa tarea no existe.';
  end if;

  insert into public.responsables (tarea, perfil)
  select p_tarea, perfiles.id
  from public.perfiles as perfiles
  where perfiles.rol = 'estudiante'
  on conflict do nothing;
end;
$$;

create or replace function public.reasignar_tarea(
  p_tarea uuid,
  p_vence timestamptz,
  p_responsables uuid[]
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_vence timestamptz;
  v_completada timestamptz;
begin
  if v_uid is null or not private.es_admin() then
    raise exception 'Solo un administrador puede reasignar.';
  end if;

  if p_vence is null or p_vence <= now() then
    raise exception 'La nueva hora de vencimiento tiene que ser posterior a ahora.';
  end if;

  select tareas.vence_en, tareas.completada_en
    into v_vence, v_completada
  from public.tareas as tareas
  where tareas.id = p_tarea
  for update;

  if not found then
    raise exception 'Esa tarea no existe.';
  end if;

  if v_completada is not null then
    raise exception 'No se puede reasignar una tarea completada.';
  end if;

  if now() < v_vence then
    raise exception 'Solo se reasignan las tareas vencidas.';
  end if;

  update public.tareas as tareas
  set vence_en = p_vence
  where tareas.id = p_tarea;

  delete from public.responsables as responsables
  where responsables.tarea = p_tarea;

  if p_responsables is not null then
    insert into public.responsables (tarea, perfil)
    select p_tarea, perfil_id
    from unnest(p_responsables) as perfil_id
    on conflict do nothing;
  end if;
end;
$$;

revoke all on function public.asignar_todos_estudiantes(uuid) from public;
revoke all on function public.reasignar_tarea(uuid, timestamptz, uuid[]) from public;

grant execute on function public.asignar_todos_estudiantes(uuid) to authenticated;
grant execute on function public.reasignar_tarea(uuid, timestamptz, uuid[]) to authenticated;
