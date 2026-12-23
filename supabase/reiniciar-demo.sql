-- Reinicia los datos de ejemplo de las cuentas de prueba de Interact2Hack.
-- Solo toca el ámbito demo (es_demo = true). No toca datos reales.
-- Requiere la migración 20261223150000_ambito_demo.sql.
-- Ejecutar en el SQL Editor de Supabase del proyecto interact2hack.
-- Las contraseñas públicas están en el README.

begin;

set local demo.reinicio = 'on';

-- 1. Cuentas de prueba (se crean si no existen; si existen, se restauran).
do $$
declare
  v_id uuid;
  c record;
begin
  for c in
    select * from (values
      ('demo.admin@example.com', 'InteractAdminDemo2026!', 'Admin demo', 'admin'),
      ('demo.estudiante@example.com', 'InteractDemo2026!', 'Estudiante demo', 'estudiante'),
      ('demo.luis@example.com', null, 'Luis Ejemplo', 'estudiante'),
      ('demo.sofia@example.com', null, 'Sofía Ejemplo', 'estudiante'),
      ('demo.diego@example.com', null, 'Diego Ejemplo', 'estudiante')
    ) as v(correo, clave, nombre, rol)
  loop
    select id into v_id from auth.users where email = c.correo;
    if v_id is null then
      v_id := gen_random_uuid();
      insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
        confirmation_token, recovery_token, email_change, email_change_token_new, email_change_token_current,
        phone_change, phone_change_token, reauthentication_token, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
      values ('00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', c.correo,
        extensions.crypt(coalesce(c.clave, encode(extensions.gen_random_bytes(18), 'hex')), extensions.gen_salt('bf')),
        now(), '', '', '', '', '', '', '', '',
        '{"provider":"email","providers":["email"]}', '{"email_verified":true}', now(), now());
      insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
      values (v_id::text, v_id, jsonb_build_object('sub', v_id::text, 'email', c.correo, 'email_verified', true, 'phone_verified', false), 'email', now(), now(), now());
    elsif c.clave is not null then
      -- Restaurar la contraseña pública (se desactiva el candado solo dentro de esta transacción).
      update auth.users set encrypted_password = extensions.crypt(c.clave, extensions.gen_salt('bf')) where id = v_id;
    end if;

    insert into public.perfiles (id, nombre, correo, telefono, rol, es_demo)
    values (v_id, c.nombre, c.correo, '', c.rol, true)
    on conflict (id) do update set nombre = excluded.nombre, rol = excluded.rol, es_demo = true;
  end loop;
end $$;

-- 2. Borrar solo datos de ejemplo anteriores (tareas demo y usuarios demo creados por visitantes).
delete from public.tareas where es_demo;
delete from public.disponibilidades d using public.perfiles p where d.perfil = p.id and p.es_demo;
delete from auth.users u using public.perfiles p
  where p.id = u.id and p.es_demo
    and p.correo not in ('demo.admin@example.com','demo.estudiante@example.com','demo.luis@example.com','demo.sofia@example.com','demo.diego@example.com');
delete from public.lugares where es_demo;
insert into public.lugares (nombre, es_demo) values
  ('Sala 3', true), ('Lobby', true), ('Mesa de mentores', true), ('Teatro', true), ('Pasillo este', true);

-- 3. Disponibilidad de hoy.
insert into public.disponibilidades (perfil, dia, desde, hasta)
select p.id, (now() at time zone 'America/Guayaquil')::date, '08:00', '18:00'
from public.perfiles p where p.es_demo and p.rol = 'estudiante';

-- 4. Tareas de ejemplo, con horas relativas al momento de reiniciar.
do $$
declare
  adm uuid := (select id from public.perfiles where correo = 'demo.admin@example.com');
  est uuid := (select id from public.perfiles where correo = 'demo.estudiante@example.com');
  luis uuid := (select id from public.perfiles where correo = 'demo.luis@example.com');
  sofia uuid := (select id from public.perfiles where correo = 'demo.sofia@example.com');
  diego uuid := (select id from public.perfiles where correo = 'demo.diego@example.com');
  t uuid;
begin
  insert into public.tareas (nombre, descripcion, lugar, vence_en, urgente, creada_por, es_demo)
  values ('Preparar Sala 3 para mentorías', 'Dejar la sala lista para las mentorías de la tarde.', 'Sala 3', now() + interval '45 minutes', false, adm, true)
  returning id into t;
  insert into public.pasos (tarea, orden, texto) values (t, 1, 'Acomodar sillas y mesas'), (t, 2, 'Probar el proyector'), (t, 3, 'Poner agua y vasos');
  insert into public.responsables (tarea, perfil) values (t, est), (t, luis);

  insert into public.tareas (nombre, lugar, vence_en, urgente, creada_por, es_demo)
  values ('Revisar el proyector del teatro', 'Teatro', now() + interval '30 minutes', true, adm, true)
  returning id into t;
  insert into public.pasos (tarea, orden, texto) values (t, 1, 'Encender el proyector'), (t, 2, 'Probar el cable HDMI');

  insert into public.tareas (nombre, lugar, vence_en, urgente, creada_por, es_demo)
  values ('Armar mesas de check-in', 'Lobby', now() + interval '3 hours', false, adm, true)
  returning id into t;
  insert into public.pasos (tarea, orden, texto) values (t, 1, 'Traer las mesas'), (t, 2, 'Poner manteles y gafetes');
  insert into public.responsables (tarea, perfil) values (t, sofia);

  insert into public.tareas (nombre, lugar, vence_en, urgente, creada_por, es_demo)
  values ('Llevar extensiones eléctricas a la Sala 3', 'Sala 3', now() + interval '75 minutes', false, adm, true)
  returning id into t;
  insert into public.pasos (tarea, orden, texto) values (t, 1, 'Buscar extensiones en bodega'), (t, 2, 'Llevarlas a la Sala 3');
  insert into public.responsables (tarea, perfil) values (t, est), (t, luis), (t, sofia), (t, diego);

  insert into public.tareas (nombre, lugar, vence_en, urgente, creada_por, es_demo)
  values ('Reponer agua en la mesa de mentores', 'Mesa de mentores', now() - interval '25 minutes', false, adm, true)
  returning id into t;
  insert into public.pasos (tarea, orden, texto) values (t, 1, 'Traer botellas de agua');
  insert into public.responsables (tarea, perfil) values (t, est);

  insert into public.tareas (nombre, lugar, vence_en, urgente, creada_por, es_demo)
  values ('Pegar la señalética de baños', 'Pasillo este', now() - interval '40 minutes', false, adm, true)
  returning id into t;
  insert into public.pasos (tarea, orden, texto, marcado_por, marcado_en, marcado_por_nombre) values
    (t, 1, 'Imprimir la señalética', luis, now() - interval '70 minutes', 'Luis Ejemplo'),
    (t, 2, 'Pegarla en los baños', luis, now() - interval '55 minutes', 'Luis Ejemplo');
  insert into public.responsables (tarea, perfil) values (t, luis);
  update public.tareas set iniciada_por = luis, iniciada_en = now() - interval '70 minutes', iniciada_por_nombre = 'Luis Ejemplo',
    completada_por = luis, completada_en = now() - interval '55 minutes', completada_por_nombre = 'Luis Ejemplo', fuera_de_hora = false
  where id = t;

  insert into public.tareas (nombre, lugar, vence_en, urgente, creada_por, es_demo)
  values ('Ordenar la mesa de premiación', 'Teatro', now() + interval '4 hours', false, adm, true)
  returning id into t;
  insert into public.pasos (tarea, orden, texto) values (t, 1, 'Ordenar trofeos y diplomas');
end $$;

commit;
