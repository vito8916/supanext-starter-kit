-- Enforce tenant boundaries on project assignments and the audit log.

-- ============================================================
-- project_members: the project and the user must both belong to org_id.
-- The foreign keys hold for every write path, and removing someone from
-- an organization now also removes their project assignments.
-- ============================================================

delete from public.project_members pm
where not exists (
    select 1 from public.projects p
    where p.id = pm.project_id and p.org_id = pm.org_id
  )
  or not exists (
    select 1 from public.organization_members om
    where om.org_id = pm.org_id and om.user_id = pm.user_id
  );

alter table public.projects
  add constraint projects_id_org_id_key unique (id, org_id);

alter table public.project_members
  add constraint project_members_project_in_org_fkey
    foreign key (project_id, org_id)
    references public.projects (id, org_id) on delete cascade,
  add constraint project_members_user_in_org_fkey
    foreign key (org_id, user_id)
    references public.organization_members (org_id, user_id) on delete cascade;

create index project_members_org_user_idx
  on public.project_members using btree (org_id, user_id);
drop index public.project_members_org_idx;

-- ============================================================
-- projects: creators lose access when they leave the organization
-- ============================================================

drop policy "Projects read by owner/admin/creator/assignee" on public.projects;

create policy "Projects read by owner/admin/creator/assignee"
on public.projects for select to authenticated
using (
  public.user_org_role(org_id) in ('owner', 'admin')
  or (
    public.user_org_role(org_id) is not null
    and (owner_id = (select auth.uid()) or public.is_project_member(id))
  )
);

-- ============================================================
-- log_app_event: only members can write to an organization's log.
-- Members and viewers are limited to the events their role can cause;
-- when a new event can be triggered by them, add it here.
-- ============================================================

create or replace function public.log_app_event(
  p_event_name text,
  p_org_id uuid default null,
  p_metadata jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_role text;
begin
  if auth.uid() is null then
    raise exception 'not_authenticated';
  end if;

  if p_org_id is not null then
    caller_role := user_org_role(p_org_id);

    if caller_role is null
      or (caller_role = 'viewer' and p_event_name not in ('invitation.accepted', 'member.left'))
      or (caller_role = 'member' and p_event_name not in ('invitation.accepted', 'member.left', 'project.created'))
    then
      raise exception 'not_authorized';
    end if;
  end if;

  insert into app_events (event_name, org_id, user_id, metadata, created_at)
  values (p_event_name, p_org_id, auth.uid(), p_metadata, now());
end;
$$;
