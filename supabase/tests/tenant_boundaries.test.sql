-- Tenant isolation tests. Run with `pnpm test:db`.
-- Acts as real users through RLS, the same way the Data API does.

begin;
create extension if not exists pgtap with schema extensions;
select plan(14);

insert into auth.users (instance_id, id, aud, role, email) values
  ('00000000-0000-0000-0000-000000000000', 'a0000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'alice@example.com'),
  ('00000000-0000-0000-0000-000000000000', 'b0000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'bob@example.com'),
  ('00000000-0000-0000-0000-000000000000', 'c0000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'carol@example.com'),
  ('00000000-0000-0000-0000-000000000000', 'd0000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'dave@example.com');

insert into public.organizations (id, name, slug, owner_id) values
  ('a0000000-0000-4000-8000-00000000000a', 'Org A', 'test-org-a', 'a0000000-0000-4000-8000-000000000001'),
  ('b0000000-0000-4000-8000-00000000000b', 'Org B', 'test-org-b', 'b0000000-0000-4000-8000-000000000001');

-- Carol is a member and Dave a viewer of org B.
insert into public.organization_members (org_id, user_id, role) values
  ('b0000000-0000-4000-8000-00000000000b', 'c0000000-0000-4000-8000-000000000001', 'member'),
  ('b0000000-0000-4000-8000-00000000000b', 'd0000000-0000-4000-8000-000000000001', 'viewer');

insert into public.projects (id, org_id, name, owner_id) values
  ('b0000000-0000-4000-8000-0000000000b1', 'b0000000-0000-4000-8000-00000000000b', 'B secret', 'b0000000-0000-4000-8000-000000000001'),
  ('b0000000-0000-4000-8000-0000000000b2', 'b0000000-0000-4000-8000-00000000000b', 'B by Carol', 'c0000000-0000-4000-8000-000000000001');

insert into public.project_members (org_id, project_id, user_id) values
  ('b0000000-0000-4000-8000-00000000000b', 'b0000000-0000-4000-8000-0000000000b1', 'c0000000-0000-4000-8000-000000000001');

set local role authenticated;

-- Alice owns org A and has no relation to org B.
set local request.jwt.claims = '{"sub": "a0000000-0000-4000-8000-000000000001", "role": "authenticated"}';

select is_empty('select 1 from public.projects', 'an outsider sees no projects of another org');

select throws_ok(
  $$insert into public.project_members (org_id, project_id, user_id) values
    ('a0000000-0000-4000-8000-00000000000a', 'b0000000-0000-4000-8000-0000000000b1', 'a0000000-0000-4000-8000-000000000001')$$,
  '23503', null,
  'an org admin cannot assign themselves to a project of another org'
);

select is_empty('select 1 from public.projects', 'the failed assignment grants no access');

select throws_ok(
  $$select public.log_app_event('member.removed', 'b0000000-0000-4000-8000-00000000000b')$$,
  'P0001', 'not_authorized',
  'an outsider cannot write to the audit log of another org'
);

select lives_ok(
  $$select public.log_app_event('organization.updated', 'a0000000-0000-4000-8000-00000000000a')$$,
  'an owner can write to their own audit log'
);

-- Dave is a viewer.
set local request.jwt.claims = '{"sub": "d0000000-0000-4000-8000-000000000001", "role": "authenticated"}';

select throws_ok(
  $$select public.log_app_event('member.removed', 'b0000000-0000-4000-8000-00000000000b')$$,
  'P0001', 'not_authorized',
  'a viewer cannot forge an admin event'
);

select lives_ok(
  $$select public.log_app_event('invitation.accepted', 'b0000000-0000-4000-8000-00000000000b')$$,
  'a viewer can log accepting an invitation'
);

-- Carol is a member, assigned to one project and creator of another.
set local request.jwt.claims = '{"sub": "c0000000-0000-4000-8000-000000000001", "role": "authenticated"}';

select results_eq(
  'select count(*)::int from public.projects', array[2],
  'a member sees the projects they created or are assigned to'
);

select lives_ok(
  $$select public.log_app_event('project.created', 'b0000000-0000-4000-8000-00000000000b')$$,
  'a member can log creating a project'
);

select lives_ok(
  $$delete from public.organization_members
    where org_id = 'b0000000-0000-4000-8000-00000000000b'
      and user_id = 'c0000000-0000-4000-8000-000000000001'$$,
  'a member can leave the org'
);

select is_empty('select 1 from public.projects', 'someone who left the org sees none of its projects');

reset role;

select is_empty(
  $$select 1 from public.project_members where user_id = 'c0000000-0000-4000-8000-000000000001'$$,
  'leaving the org removes project assignments'
);

select throws_ok(
  $$insert into public.projects (org_id, name, slug, owner_id) values
    ('b0000000-0000-4000-8000-00000000000b', 'Same', 'same', 'b0000000-0000-4000-8000-000000000001'),
    ('b0000000-0000-4000-8000-00000000000b', 'Same', 'same', 'b0000000-0000-4000-8000-000000000001')$$,
  '23505', null,
  'two projects in one org cannot share a slug'
);

select lives_ok(
  $$insert into public.projects (org_id, name, slug, owner_id) values
    ('a0000000-0000-4000-8000-00000000000a', 'Same', 'same', 'a0000000-0000-4000-8000-000000000001')$$,
  'a slug can be used again in another org'
);

select * from finish();
rollback;
