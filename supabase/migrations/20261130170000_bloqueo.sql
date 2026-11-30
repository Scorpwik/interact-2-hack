-- Bloqueo de edición R13 / S-48.

create or replace function public.tomar_bloqueo(p_tarea uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_por uuid;
  v_desde timestamptz;
  v_nombre text;
begin
  if v_uid is null or not private.es_admin() then
    raise exception 'Solo un administrador puede editar.';
  end if;

  select tareas.editando_por, tareas.editando_desde
    into v_por, v_desde
  from public.tareas as tareas
  where tareas.id = p_tarea
  for update;

  if not found then
    raise exception 'Esa tarea no existe.';
  end if;

  if v_por is not null
    and v_por <> v_uid
    and v_desde is not null
    and now() - v_desde < interval '15 minutes' then
    select perfiles.nombre into v_nombre
    from public.perfiles as perfiles
    where perfiles.id = v_por;
    raise exception 'No se puede editar: % la está editando.', coalesce(v_nombre, 'otro administrador');
  end if;

  update public.tareas as tareas
  set editando_por = v_uid, editando_desde = now()
  where tareas.id = p_tarea;
end;
$$;

create or replace function public.renovar_bloqueo(p_tarea uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not private.es_admin() then
    raise exception 'Solo un administrador puede editar.';
  end if;

  update public.tareas as tareas
  set editando_desde = now()
  where tareas.id = p_tarea
    and tareas.editando_por = v_uid;

  if not found then
    raise exception 'No tienes el bloqueo de esta tarea.';
  end if;
end;
$$;

create or replace function public.liberar_bloqueo(p_tarea uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'Inicia sesión.';
  end if;

  update public.tareas as tareas
  set editando_por = null, editando_desde = null
  where tareas.id = p_tarea
    and tareas.editando_por = v_uid;
end;
$$;

create or replace function public.liberar_bloqueos_mios()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    return;
  end if;
  update public.tareas as tareas
  set editando_por = null, editando_desde = null
  where tareas.editando_por = v_uid;
end;
$$;

revoke all on function public.tomar_bloqueo(uuid) from public;
revoke all on function public.renovar_bloqueo(uuid) from public;
revoke all on function public.liberar_bloqueo(uuid) from public;
revoke all on function public.liberar_bloqueos_mios() from public;

grant execute on function public.tomar_bloqueo(uuid) to authenticated;
grant execute on function public.renovar_bloqueo(uuid) to authenticated;
grant execute on function public.liberar_bloqueo(uuid) to authenticated;
grant execute on function public.liberar_bloqueos_mios() to authenticated;
