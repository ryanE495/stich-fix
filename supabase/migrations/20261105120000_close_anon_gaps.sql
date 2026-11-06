-- =============================================================================
-- Close the two remaining public-key gaps. Paste the whole file into the
-- Supabase SQL Editor and run it once. Safe to run again.
--
-- Customers, jobs and job-photo ROWS were already locked by the admin app's
-- migration 011. This handles what that migration left open.
-- =============================================================================

begin;

-- PART 1: No direct inserts into the repair tables.
-- Migration 011 gave the public key INSERT on both tables, with no conditions.
-- That let anyone skip the form's validation and spam checks and write straight
-- into the Repairs tab. The form doesn't use that route: it saves through
-- submit_repair_request() and attach_repair_photo(), which keep working because
-- they run with their own privileges.
drop policy if exists repair_requests_public_intake on public.repair_requests;
drop policy if exists repair_photos_public_intake on public.repair_photos;
revoke insert on public.repair_requests from anon;
revoke insert on public.repair_photos from anon;

-- PART 2: The public can no longer list the job photos bucket.
-- Migration 011 removed public upload/change/delete here but left this read
-- policy, so anyone could walk the bucket and find every job's photos. Signed-in
-- users keep it (the admin app needs it to delete photos). Saved photo links keep
-- working because the bucket itself stays public; see the note in the handoff.
drop policy if exists stitchworks_job_photos_read on storage.objects;
create policy stitchworks_job_photos_read
  on storage.objects for select
  to authenticated
  using (bucket_id = 'stitchworks-job-photos');

commit;

-- PART 3: Report. Changes nothing. This is the table you'll see after running.
-- Expected:
--   * "public key table access": only stitchworks_portfolio_items / SELECT
--   * "public key row policy": only the portfolio read policy
--   * "public key storage policy": no job-photos row
--   * "signed-in account": should be only people you trust with customer data.
--     Head Water is shared with your other sites, and ANY account listed here
--     can read and change customers and jobs.
select 'public key table access' as check_name,
       table_name || ' / ' || privilege_type as detail
  from information_schema.role_table_grants
 where grantee = 'anon'
   and table_schema = 'public'
   and (table_name like 'stitchworks\_%' or table_name like 'repair\_%')
union all
select 'public key row policy', tablename || ' / ' || policyname || ' / ' || cmd
  from pg_policies
 where schemaname = 'public'
   and (tablename like 'stitchworks\_%' or tablename like 'repair\_%')
   and (roles && array['anon', 'public']::name[])
union all
select 'public key storage policy', policyname || ' / ' || cmd
  from pg_policies
 where schemaname = 'storage'
   and tablename = 'objects'
   and (roles && array['anon', 'public']::name[])
union all
select 'signed-in account',
       coalesce(email, '(no email)') || ' / last sign-in ' || coalesce(last_sign_in_at::date::text, 'never')
  from auth.users
 order by 1, 2;
