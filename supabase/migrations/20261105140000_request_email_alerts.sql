-- =============================================================================
-- Email alerts for new requests, from both forms. Paste the whole file into the
-- Supabase SQL Editor and run it once, AFTER 20261105130000_upholstery_requests.sql.
-- Safe to run again; it keeps the same secret.
-- =============================================================================

begin;

-- PART 1: Let the database make outbound web calls.
-- pg_net queues the call and sends it after the request has saved, so the
-- customer's form never waits on email.
create extension if not exists pg_net with schema extensions;

-- PART 2: A random shared secret, stored encrypted in Supabase Vault.
-- It proves to the email function that this trigger is the caller, so nobody
-- else can use the function's public address to send you email.
do $$
begin
  if not exists (select 1 from vault.secrets where name = 'request_alert_secret') then
    perform vault.create_secret(
      replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
      'request_alert_secret',
      'Shared with the notify-new-request edge function'
    );
  end if;
end;
$$;

-- PART 3: The function that calls the email function.
-- The exception block is what guarantees an alert problem can never stop a
-- request from saving: any error becomes a logged warning and the insert continues.
create or replace function private.notify_new_request()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_secret text;
begin
  select decrypted_secret into v_secret
    from vault.decrypted_secrets
   where name = 'request_alert_secret';

  perform net.http_post(
    url := 'https://bswmrfxdadcmuyhmsagv.supabase.co/functions/v1/notify-new-request',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-alert-secret', v_secret),
    body := jsonb_build_object(
      'request_number', new.request_number,
      'source', new.source,
      'contact_name', new.contact_name,
      'contact_phone', new.contact_phone,
      'contact_email', new.contact_email,
      'project_type', new.item_details ->> 'project_type',
      'category', new.category,
      'message', new.damage_notes
    ),
    timeout_milliseconds := 10000
  );
  return new;
exception when others then
  raise warning 'Request alert not queued for %: %', new.request_number, sqlerrm;
  return new;
end;
$$;

revoke all on function private.notify_new_request() from public, anon, authenticated;

-- PART 4: Run it for each new request from a public form.
-- Requests you add by hand in the admin app don't email you.
drop trigger if exists repair_requests_notify on public.repair_requests;
create trigger repair_requests_notify
  after insert on public.repair_requests
  for each row
  when (new.raw_payload ->> 'source' is distinct from 'admin_app')
  execute function private.notify_new_request();

commit;

-- PART 5: Report. Changes nothing. The "secret" row is the value to paste into
-- the REQUEST_ALERT_SECRET setting in Supabase. Don't share it or paste it in chat.
select 'trigger installed' as check_name,
       exists (select 1 from pg_trigger where tgname = 'repair_requests_notify')::text as result
union all
select 'secret', decrypted_secret
  from vault.decrypted_secrets
 where name = 'request_alert_secret';

-- If alerts stop arriving, recent call results are in net._http_response.
