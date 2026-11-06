-- =============================================================================
-- Stitchworks Interiors quote form. Paste the whole file into the Supabase SQL
-- Editor and run it once, AFTER 20261105120000_close_anon_gaps.sql. Safe to run
-- again. Nothing here changes the mail-in form or existing requests.
-- =============================================================================

begin;

-- PART 1: Tag every request with where it came from.
-- Existing and future mail-in requests get 'mail_in' automatically. The Repairs
-- tab uses this for the badge, the filter and the photo labels.
alter table public.repair_requests
  add column if not exists source text not null default 'mail_in';

alter table public.repair_requests
  drop constraint if exists repair_requests_source_check;
alter table public.repair_requests
  add constraint repair_requests_source_check check (source in ('mail_in', 'upholstery'));

create index if not exists repair_requests_source_created_at_idx
  on public.repair_requests (source, created_at desc);

-- PART 2: The one way the public quote form can save a request.
-- Same protections as the mail-in form: the public key can run this function but
-- still can't read or change anything. It accepts only these fields, sets the tag
-- itself so it can't be faked, rejects bots (hidden field, minimum time on the
-- form) and won't create a duplicate if a customer's retry arrives twice.
-- Where things land: message -> damage_notes, project type -> item_details.
-- Email is optional, because you follow up by phone; a blank is stored as ''
-- since that column is required on the table.
create or replace function public.submit_upholstery_request(payload jsonb)
returns table (id uuid, request_number text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_client_id     uuid;
  v_id            uuid;
  v_number        text;
  v_elapsed       jsonb;
  v_name          text;
  v_phone         text;
  v_email         text;
  v_project_type  text;
  v_message       text;
begin
  if payload is null or jsonb_typeof(payload) <> 'object' then
    perform private.rr_fail('payload', 'The request was empty. Refresh the page and try again.');
  end if;
  if octet_length(payload::text) > 20000 then
    perform private.rr_fail('payload', 'The request was too large to save.');
  end if;

  -- Spam checks. The time floor is lower than mail-in's because this form is one
  -- short page that a browser can autofill.
  if coalesce(payload ->> 'website', '') <> '' then
    perform private.rr_fail('spam_check', 'The request could not be accepted.');
  end if;
  v_elapsed := payload -> 'form_elapsed_ms';
  if v_elapsed is null or jsonb_typeof(v_elapsed) <> 'number' or (v_elapsed #>> '{}')::numeric < 3000 then
    perform private.rr_fail('spam_check', 'The request could not be accepted.');
  end if;

  -- A retried submission returns the row it already created.
  if payload ? 'client_submission_id' then
    begin
      v_client_id := (payload ->> 'client_submission_id')::uuid;
    exception when invalid_text_representation then
      perform private.rr_fail('client_submission_id', 'The request was malformed. Refresh the page and try again.');
    end;
    select r.id, r.request_number into v_id, v_number
      from public.repair_requests r
     where r.client_submission_id = v_client_id;
    if found then
      return query select v_id, v_number;
      return;
    end if;
  end if;

  v_name := private.rr_text(payload, 'contact_name', 200, true, 'Enter your name.');

  v_phone := private.rr_text(payload, 'contact_phone', 40, true, 'Enter a phone number with the area code.');
  if length(regexp_replace(v_phone, '[^0-9]', '', 'g')) not in (10, 11) then
    perform private.rr_fail('contact_phone', 'Enter a 10-digit phone number with the area code.');
  end if;

  v_email := private.rr_text(payload, 'contact_email', 254, false, 'That email address looks incomplete.');
  if v_email is not null and v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]{2,}$' then
    perform private.rr_fail('contact_email', 'That email address looks incomplete.');
  end if;

  v_project_type := payload ->> 'project_type';
  if v_project_type is null
     or v_project_type not in ('residential', 'restaurant_bar', 'hotel_lodge', 'designer_trade', 'other') then
    perform private.rr_fail('project_type', 'Choose a project type.');
  end if;

  v_message := private.rr_text(payload, 'message', 4000, false, 'That message is too long.');

  begin
    insert into public.repair_requests (
      source, item_details, damage_notes,
      contact_name, contact_phone, contact_email, contact_method,
      raw_payload, client_submission_id
    )
    values (
      'upholstery',
      jsonb_build_object('project_type', v_project_type),
      v_message,
      v_name, v_phone, coalesce(v_email, ''), 'phone',
      -- Only the checked values, never whatever the browser sent.
      jsonb_build_object(
        'source', 'upholstery',
        'project_type', v_project_type,
        'contact_name', v_name,
        'contact_phone', v_phone,
        'contact_email', v_email,
        'message', v_message
      ),
      v_client_id
    )
    returning repair_requests.id, repair_requests.request_number into v_id, v_number;
  exception
    -- Two clicks racing with the same client_submission_id: return the one that won.
    when unique_violation then
      if v_client_id is null then raise; end if;
      select r.id, r.request_number into v_id, v_number
        from public.repair_requests r
       where r.client_submission_id = v_client_id;
      if not found then raise; end if;
  end;

  return query select v_id, v_number;
end;
$$;

revoke all on function public.submit_upholstery_request(jsonb) from public;
grant execute on function public.submit_upholstery_request(jsonb) to anon, authenticated;

commit;

-- PART 3: Report. Changes nothing. Expect two rows, both showing a result:
--   "tag column" = source, "save function" = true.
select 'tag column' as check_name, column_name::text as result
  from information_schema.columns
 where table_schema = 'public' and table_name = 'repair_requests' and column_name = 'source'
union all
select 'save function',
       has_function_privilege('anon', 'public.submit_upholstery_request(jsonb)', 'execute')::text;

-- Photos need no change: the form reuses the existing private bucket, upload
-- rule and attach_repair_photo(). Up to three photos use the existing slots, and
-- the admin app labels them Photo 1-3 on upholstery requests.
