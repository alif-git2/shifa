-- Shifa Ruqaiyah Center - complete three-form schema
-- Supabase Dashboard -> SQL Editor -> New query -> run this entire file.

create extension if not exists pgcrypto;

create sequence if not exists public.patient_record_sequence start with 1 increment by 1 cache 1;
create sequence if not exists public.member_form_sequence start with 1 increment by 1 cache 1;
create sequence if not exists public.refund_form_sequence start with 1 increment by 1 cache 1;

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  patient_id text not null unique,
  form_type text not null,
  patient_name text not null,
  phone text,
  data jsonb not null default '{}'::jsonb,
  pdf_path text,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Migration compatibility with the older starter project.
alter table public.submissions drop constraint if exists submissions_form_type_check;
update public.submissions set form_type = 'member_form' where form_type = 'form_2';
update public.submissions set form_type = 'refund_form' where form_type = 'form_3';
alter table public.submissions add constraint submissions_form_type_check
  check (form_type in ('official_record', 'member_form', 'refund_form'));

alter table public.submissions alter column phone drop not null;

alter table public.submissions drop constraint if exists submissions_phone_check;
alter table public.submissions add constraint submissions_phone_check
  check (phone is null or phone = '' or phone ~ '^01[0-9]{9}$');

create or replace function public.set_submission_patient_id()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
declare
  record_number bigint;
  record_prefix text;
begin
  if new.patient_id is null or btrim(new.patient_id) = '' then
    case new.form_type
      when 'official_record' then
        record_prefix := 'SRC';
        record_number := nextval('public.patient_record_sequence');
      when 'member_form' then
        record_prefix := 'MBR';
        record_number := nextval('public.member_form_sequence');
      when 'refund_form' then
        record_prefix := 'RTF';
        record_number := nextval('public.refund_form_sequence');
      else
        raise exception 'Unsupported form type: %', new.form_type;
    end case;

    new.patient_id := record_prefix || '-' || to_char(current_date, 'YYYY') || '-' || lpad(record_number::text, 6, '0');
  end if;
  return new;
end;
$$;

drop trigger if exists set_submission_patient_id_trigger on public.submissions;
create trigger set_submission_patient_id_trigger
before insert on public.submissions
for each row execute function public.set_submission_patient_id();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_submissions_updated_at_trigger on public.submissions;
create trigger set_submissions_updated_at_trigger
before update on public.submissions
for each row execute function public.set_updated_at();

create index if not exists submissions_created_at_idx on public.submissions (created_at desc);
create index if not exists submissions_patient_name_idx on public.submissions (patient_name);
create index if not exists submissions_phone_idx on public.submissions (phone);
create index if not exists submissions_created_by_idx on public.submissions (created_by);
create index if not exists submissions_form_type_idx on public.submissions (form_type);

alter table public.submissions enable row level security;

drop policy if exists "Authenticated admins can read submissions" on public.submissions;
create policy "Authenticated admins can read submissions" on public.submissions
for select to authenticated using ((select auth.uid()) is not null);

drop policy if exists "Authenticated admins can create submissions" on public.submissions;
create policy "Authenticated admins can create submissions" on public.submissions
for insert to authenticated with check ((select auth.uid()) = created_by);

drop policy if exists "Authenticated admins can update submissions" on public.submissions;
create policy "Authenticated admins can update submissions" on public.submissions
for update to authenticated using ((select auth.uid()) is not null) with check ((select auth.uid()) is not null);

drop policy if exists "Authenticated admins can delete submissions" on public.submissions;
create policy "Authenticated admins can delete submissions" on public.submissions
for delete to authenticated using ((select auth.uid()) is not null);

revoke all on table public.submissions from anon;
grant select, insert, update, delete on table public.submissions to authenticated;
grant usage, select on sequence public.patient_record_sequence to authenticated;
grant usage, select on sequence public.member_form_sequence to authenticated;
grant usage, select on sequence public.refund_form_sequence to authenticated;
