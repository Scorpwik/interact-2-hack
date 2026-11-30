-- RPC de ejecución: marcar pasos, observar y completar (P9).
-- No hay políticas de escritura en pasos ni observaciones.

create or replace function public.marcar_paso(p_paso uuid, p_marcado boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_tarea uuid;
  v_nombre text;
  v_completada timestamptz;
begin
  if v_uid is null then
    raise exception 'Inicia sesión para marcar un paso.';
  end if;

  select pasos.tarea
    into v_tarea
  from public.pasos as pasos
  where pasos.id = p_paso;

  if v_tarea is null then
    raise exception 'Ese paso no existe.';
  end if;

  perform 1
  from public.tareas as tareas
  where tareas.id = v_tarea
  for update;

  select tareas.completada_en
    into v_completada
  from public.tareas as tareas
  where tareas.id = v_tarea;

  if v_completada is not null then
    raise exception 'No se puede marcar un paso de una tarea completada.';
  end if;

  if not exists (
    select 1
    from public.responsables as responsables
    where responsables.tarea = v_tarea
      and responsables.perfil = v_uid
  ) then
    raise exception 'Solo un responsable puede marcar pasos.';
  end if;

  select perfiles.nombre
    into v_nombre
  from public.perfiles as perfiles
  where perfiles.id = v_uid;

  if p_marcado then
    update public.pasos as pasos
    set
      marcado_por = v_uid,
      marcado_en = now(),
      marcado_por_nombre = v_nombre
    where pasos.id = p_paso;

    update public.tareas as tareas
    set
      iniciada_por = coalesce(tareas.iniciada_por, v_uid),
      iniciada_en = coalesce(tareas.iniciada_en, now()),
      iniciada_por_nombre = coalesce(tareas.iniciada_por_nombre, v_nombre)
    where tareas.id = v_tarea;
  else
    update public.pasos as pasos
    set
      marcado_por = null,
      marcado_en = null,
      marcado_por_nombre = null
    where pasos.id = p_paso;
  end if;
end;
$$;

create or replace function public.escribir_observacion(p_tarea uuid, p_texto text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_nombre text;
  v_texto text := trim(both from coalesce(p_texto, ''));
  v_completada timestamptz;
begin
  if v_uid is null then
    raise exception 'Inicia sesión para escribir una observación.';
  end if;

  if v_texto = '' then
    raise exception 'La observación no puede estar vacía.';
  end if;

  perform 1
  from public.tareas as tareas
  where tareas.id = p_tarea
  for update;

  if not found then
    raise exception 'Esa tarea no existe.';
  end if;

  select tareas.completada_en
    into v_completada
  from public.tareas as tareas
  where tareas.id = p_tarea;

  if v_completada is not null then
    raise exception 'La tarea ya está completada.';
  end if;

  if not exists (
    select 1
    from public.responsables as responsables
    where responsables.tarea = p_tarea
      and responsables.perfil = v_uid
  ) then
    raise exception 'Solo un responsable puede escribir observaciones.';
  end if;

  select perfiles.nombre
    into v_nombre
  from public.perfiles as perfiles
  where perfiles.id = v_uid;

  insert into public.observaciones (tarea, autor, autor_nombre, texto)
  values (p_tarea, v_uid, v_nombre, v_texto);
end;
$$;

create or replace function public.completar_tarea(p_tarea uuid, p_observacion text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_nombre text;
  v_texto text := trim(both from coalesce(p_observacion, ''));
  v_completada timestamptz;
  v_vence timestamptz;
  v_total integer;
  v_marcados integer;
begin
  if v_uid is null then
    raise exception 'Inicia sesión para completar la tarea.';
  end if;

  if v_texto = '' then
    raise exception 'Escribe una observación para completar.';
  end if;

  select
    tareas.completada_en,
    tareas.vence_en
    into v_completada, v_vence
  from public.tareas as tareas
  where tareas.id = p_tarea
  for update;

  if not found then
    raise exception 'Esa tarea no existe.';
  end if;

  if v_completada is not null then
    raise exception 'La tarea ya está completada.';
  end if;

  if not exists (
    select 1
    from public.responsables as responsables
    where responsables.tarea = p_tarea
      and responsables.perfil = v_uid
  ) then
    raise exception 'Solo un responsable puede completar la tarea.';
  end if;

  select
    count(*)::integer,
    count(*) filter (where pasos.marcado_en is not null)::integer
    into v_total, v_marcados
  from public.pasos as pasos
  where pasos.tarea = p_tarea;

  if v_total = 0 or v_marcados < v_total then
    raise exception 'Marca todos los pasos antes de completar.';
  end if;

  select perfiles.nombre
    into v_nombre
  from public.perfiles as perfiles
  where perfiles.id = v_uid;

  insert into public.observaciones (tarea, autor, autor_nombre, texto)
  values (p_tarea, v_uid, v_nombre, v_texto);

  update public.tareas as tareas
  set
    completada_por = v_uid,
    completada_en = now(),
    completada_por_nombre = v_nombre,
    fuera_de_hora = (now() >= v_vence)
  where tareas.id = p_tarea;
end;
$$;

revoke all on function public.marcar_paso(uuid, boolean) from public;
revoke all on function public.escribir_observacion(uuid, text) from public;
revoke all on function public.completar_tarea(uuid, text) from public;

grant execute on function public.marcar_paso(uuid, boolean) to authenticated;
grant execute on function public.escribir_observacion(uuid, text) to authenticated;
grant execute on function public.completar_tarea(uuid, text) to authenticated;
