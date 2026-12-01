-- منصة تأسيس الإنجليزي: إعداد قاعدة البيانات في Supabase
-- الخطوات: افتح Supabase > SQL Editor > New query > الصق هذا الملف كاملًا > Run
-- قبل التشغيل: غيّر كلمة المرور في السطر المحدد بالعلامة (غيّرني) إلى رقم المرور الذي تريده للمعلمة.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_key text not null unique,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.settings (
  key text primary key,
  value text not null
);

create table if not exists public.teacher_attempts (
  at timestamptz not null default now()
);

-- لا توجد أي سياسة وصول مباشر: الجداول مغلقة تمامًا أمام الإنترنت.
-- كل شيء يمر عبر الدوال الآتية فقط، وهي التي تقرر ما يراه الطالب وما تراه المعلمة.
alter table public.students enable row level security;
alter table public.settings enable row level security;
alter table public.teacher_attempts enable row level security;
revoke all on public.students, public.settings, public.teacher_attempts from anon, authenticated;

-- رقم مرور المعلمة (غيّرني): غيّر 12345678 إلى رقمك السري
insert into public.settings(key, value)
values ('teacher_hash', extensions.crypt('12345678', extensions.gen_salt('bf')))
on conflict (key) do nothing;

create or replace function public.norm_name(t text) returns text
language sql immutable as $$
  select lower(regexp_replace(btrim(coalesce(t,'')), '\s+', ' ', 'g'))
$$;

-- التحقق من رقم مرور المعلمة، مع إيقاف مؤقت بعد محاولات خاطئة كثيرة.
-- تُرجع حالة نصية بدل رفع خطأ، حتى تُحفظ المحاولة الخاطئة فعلًا.
create or replace function public.check_teacher(p text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare h text; n int;
begin
  select count(*) into n from teacher_attempts where at > now() - interval '10 minutes';
  if n >= 10 then return 'locked'; end if;
  select value into h from settings where key = 'teacher_hash';
  if h is null or p is null or extensions.crypt(p, h) <> h then
    insert into teacher_attempts default values;
    delete from teacher_attempts where at < now() - interval '1 day';
    return 'unauthorized';
  end if;
  return 'ok';
end $$;
revoke all on function public.check_teacher(text) from public, anon, authenticated;

-- ===== دوال الطالب: يسجّل نفسه باسمه ويرى سجله هو فقط =====
-- الطالب الجديد يُنشأ له ملف تلقائيًا ويظهر مباشرة في لوحة المعلمة، دون موافقة.
create or replace function public.student_login(p_name text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r students; n text := btrim(regexp_replace(coalesce(p_name,''), '\s+', ' ', 'g'));
begin
  if n = '' or length(n) > 60 then return jsonb_build_object('ok', false, 'error', 'bad_name'); end if;
  select * into r from students where name_key = norm_name(n);
  if not found then
    if (select count(*) from students) >= 500 then return jsonb_build_object('ok', false, 'error', 'full'); end if;
    insert into students(name, name_key, data) values (n, norm_name(n), jsonb_build_object('name', n))
      on conflict (name_key) do nothing;
    select * into r from students where name_key = norm_name(n);
  end if;
  return jsonb_build_object('ok', true, 'name', r.name, 'data', r.data);
end $$;

create or replace function public.student_save(p_name text, p_data jsonb) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' or length(p_data::text) > 300000 then
    return false;
  end if;
  update students set data = p_data, updated_at = now() where name_key = norm_name(p_name);
  return found;
end $$;

-- ===== دوال المعلمة: كلها تتطلب رقم المرور، وتُرجع {ok:true,...} أو {ok:false,error:...} =====
create or replace function public.teacher_list(p text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare st text := check_teacher(p);
begin
  if st <> 'ok' then return jsonb_build_object('ok', false, 'error', st); end if;
  return jsonb_build_object('ok', true, 'students', coalesce(
    (select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'data', data, 'updated_at', updated_at) order by created_at) from students), '[]'::jsonb));
end $$;

create or replace function public.teacher_add(p text, names text[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare st text := check_teacher(p); n text; c int := 0;
begin
  if st <> 'ok' then return jsonb_build_object('ok', false, 'error', st); end if;
  foreach n in array names loop
    n := btrim(regexp_replace(coalesce(n,''), '\s+', ' ', 'g'));
    if n <> '' and length(n) <= 60 then
      insert into students(name, name_key) values (n, norm_name(n)) on conflict (name_key) do nothing;
      if found then c := c + 1; end if;
    end if;
  end loop;
  return jsonb_build_object('ok', true, 'added', c);
end $$;

create or replace function public.teacher_rename(p text, sid uuid, new_name text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare st text := check_teacher(p); n text := btrim(regexp_replace(coalesce(new_name,''), '\s+', ' ', 'g'));
begin
  if st <> 'ok' then return jsonb_build_object('ok', false, 'error', st); end if;
  if n = '' or length(n) > 60 then return jsonb_build_object('ok', false, 'error', 'bad_name'); end if;
  update students set name = n, name_key = norm_name(n),
         data = jsonb_set(data, '{name}', to_jsonb(n)), updated_at = now() where id = sid;
  return jsonb_build_object('ok', found);
exception when unique_violation then
  return jsonb_build_object('ok', false, 'error', 'duplicate');
end $$;

create or replace function public.teacher_delete(p text, sid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare st text := check_teacher(p);
begin
  if st <> 'ok' then return jsonb_build_object('ok', false, 'error', st); end if;
  delete from students where id = sid;
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.teacher_check(p text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare st text := check_teacher(p);
begin
  return jsonb_build_object('ok', st = 'ok', 'error', case when st = 'ok' then null else st end);
end $$;

create or replace function public.teacher_set_passcode(p text, new_pass text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare st text := check_teacher(p);
begin
  if st <> 'ok' then return jsonb_build_object('ok', false, 'error', st); end if;
  if new_pass is null or length(new_pass) < 6 then return jsonb_build_object('ok', false, 'error', 'short'); end if;
  update settings set value = extensions.crypt(new_pass, extensions.gen_salt('bf')) where key = 'teacher_hash';
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.student_login(text), public.student_save(text, jsonb),
  public.teacher_list(text), public.teacher_add(text, text[]), public.teacher_rename(text, uuid, text),
  public.teacher_delete(text, uuid), public.teacher_check(text), public.teacher_set_passcode(text, text)
  from public;
grant execute on function public.student_login(text), public.student_save(text, jsonb),
  public.teacher_list(text), public.teacher_add(text, text[]), public.teacher_rename(text, uuid, text),
  public.teacher_delete(text, uuid), public.teacher_check(text), public.teacher_set_passcode(text, text)
  to anon, authenticated;
