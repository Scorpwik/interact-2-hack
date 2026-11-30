-- R17 una tarea abierta; R24 presencia para terminar una vencida.

create table public.presencias (
  tarea uuid not null references public.tareas (id) on delete cascade,
  perfil uuid not null references public.perfiles (id) on delete cascade,
  desde timestamptz not null default now(),
  ultimo_latido timestamptz not null default now(),
  primary key (tarea, perfil)
);

create index presencias_perfil_idx on public.presencias (perfil);

alter table public.presencias enable row level security;

revoke all on table public.presencias from public;
revoke all on table public.presencias from authenticated;
grant select on table public.presencias to authenticated;

create policy presencias_select_propia
  on public.presencias
  for select
  to authenticated
  using (perfil = (select auth.uid()));

create or replace function public.registrar_presencia(p_tarea uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_prev timestamptz;
begin
  if v_uid is null then
    raise exception 'Inicia sesión.';
  end if;

  if not exists (
    select 1
    from public.responsables as responsables
    where responsables.tarea = p_tarea
      and responsables.perfil = v_uid
  ) then
    raise exception 'Solo un responsable puede registrar presencia.';
  end if;

  select presencias.ultimo_latido
    into v_prev
  from public.presencias as presencias
  where presencias.tarea = p_tarea
    and presencias.perfil = v_uid;

  if v_prev is null then
    insert into public.presencias (tarea, perfil, desde, ultimo_latido)
    values (p_tarea, v_uid, now(), now());
  elsif now() - v_prev > interval '2 minutes' then
    update public.presencias as presencias
    set desde = now(), ultimo_latido = now()
    where presencias.tarea = p_tarea
      and presencias.perfil = v_uid;
  else
    update public.presencias as presencias
    set ultimo_latido = now()
    where presencias.tarea = p_tarea
      and presencias.perfil = v_uid;
  end if;
end;
$$;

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
  v_abierta uuid;
  v_abierta_nombre text;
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

  if p_marcado then
    select tareas.id, tareas.nombre
      into v_abierta, v_abierta_nombre
    from public.tareas as tareas
    where tareas.id <> v_tarea
      and tareas.completada_en is null
      and tareas.vence_en > now()
      and exists (
        select 1
        from public.pasos as pasos
        where pasos.tarea = tareas.id
          and pasos.marcado_por = v_uid
      )
      and exists (
        select 1
        from public.pasos as pasos
        where pasos.tarea = tareas.id
          and pasos.marcado_en is not null
      )
    limit 1;

    if v_abierta is not null then
      raise exception 'Termina "%" antes de empezar otra tarea.', v_abierta_nombre
        using detail = v_abierta::text;
    end if;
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
  v_desde timestamptz;
  v_latido timestamptz;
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

  if now() >= v_vence then
    select presencias.desde, presencias.ultimo_latido
      into v_desde, v_latido
    from public.presencias as presencias
    where presencias.tarea = p_tarea
      and presencias.perfil = v_uid;

    if v_desde is null
      or v_desde >= v_vence
      or v_latido < now() - interval '2 minutes' then
      raise exception 'Ya no puedes completar esta tarea. Un administrador tiene que reasignarla.';
    end if;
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

revoke all on function public.registrar_presencia(uuid) from public;
grant execute on function public.registrar_presencia(uuid) to authenticated;
revoke all on function public.marcar_paso(uuid, boolean) from public;
grant execute on function public.marcar_paso(uuid, boolean) to authenticated;
revoke all on function public.completar_tarea(uuid, text) from public;
grant execute on function public.completar_tarea(uuid, text) to authenticated;
