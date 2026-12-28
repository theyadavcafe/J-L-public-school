-- Class in-charge teachers may publish notices to their assigned class or one student.
-- Parent reads and push delivery are scoped to the selected child/class.

alter table public.notices
  add column if not exists target_student_ids uuid[];

create or replace function private.teacher_is_class_incharge_for_class(p_class_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, private
as $$
  select exists (
    select 1 from public.teacher_assignments ta
    where ta.teacher_user_id = auth.uid()
      and ta.class_id = p_class_id
      and (ta.is_class_incharge is true or ta.assignment_type = 'class_incharge')
  );
$$;
grant execute on function private.teacher_is_class_incharge_for_class(uuid) to authenticated;

create or replace function private.can_read_school_notice(
  p_target_class_ids uuid[],
  p_target_student_ids uuid[],
  p_target_audience text
)
returns boolean
language plpgsql
stable
security definer
set search_path = public, private
as $$
declare
  v_role text;
  v_allowed boolean := false;
begin
  select role into v_role from public.profiles
  where user_id = auth.uid() and is_active is true;
  if v_role in ('principal','super_admin','teacher') then
    return true;
  end if;
  if v_role not in ('parent','student') or coalesce(p_target_audience,'school') <> 'school' then
    return false;
  end if;
  if v_role = 'parent' then
    select exists (
      select 1
      from public.parent_students ps
      join public.parents p on p.id = ps.parent_id
      join public.students s on s.id = ps.student_id
      where p.user_id = auth.uid()
        and (
          (coalesce(cardinality(p_target_student_ids),0) > 0 and s.id = any(p_target_student_ids))
          or
          (coalesce(cardinality(p_target_student_ids),0) = 0 and
            (coalesce(cardinality(p_target_class_ids),0) = 0 or s.class_id = any(p_target_class_ids)))
        )
    ) into v_allowed;
  else
    select exists (
      select 1 from public.students s
      where s.user_id = auth.uid()
        and (
          (coalesce(cardinality(p_target_student_ids),0) > 0 and s.id = any(p_target_student_ids))
          or
          (coalesce(cardinality(p_target_student_ids),0) = 0 and
            (coalesce(cardinality(p_target_class_ids),0) = 0 or s.class_id = any(p_target_class_ids)))
        )
    ) into v_allowed;
  end if;
  return v_allowed;
end;
$$;
grant execute on function private.can_read_school_notice(uuid[],uuid[],text) to authenticated;

drop policy if exists "signed in users read notices for their session" on public.notices;
create policy "signed in users read notices for their session"
on public.notices for select to authenticated
using (
  private.is_principal()
  or is_super_admin()
  or (
    (academic_year_id is null or academic_year_id = (
      select ay.id from public.academic_years ay where ay.is_active = true limit 1
    ))
    and private.can_read_school_notice(target_class_ids,target_student_ids,target_audience)
  )
);

drop policy if exists "principal or active permitted teacher publish notices" on public.notices;
create policy "principal or active permitted teacher publish notices"
on public.notices for insert to authenticated
with check (
  private.is_principal()
  or (
    published_by = auth.uid()
    and exists (
      select 1 from public.profiles p
      where p.user_id = auth.uid()
        and p.role = 'teacher'
        and p.is_active is true
    )
    and (
      exists (
        select 1 from public.profiles p
        where p.user_id = auth.uid()
          and p.can_publish_notices is true
      )
      or (
        coalesce(target_audience,'school') = 'school'
        and (
          (
            coalesce(cardinality(target_student_ids),0) > 0
            and coalesce(cardinality(target_class_ids),0) = 0
            and not exists (
              select 1 from unnest(target_student_ids) sid
              where not exists (
                select 1 from public.students s
                where s.id = sid
                  and private.teacher_is_class_incharge_for_class(s.class_id)
              )
            )
          )
          or
          (
            coalesce(cardinality(target_class_ids),0) > 0
            and coalesce(cardinality(target_student_ids),0) = 0
            and not exists (
              select 1 from unnest(target_class_ids) cid
              where not private.teacher_is_class_incharge_for_class(cid)
            )
          )
        )
      )
    )
  )
);

-- Use explicit column aliases for array elements in the policy checks.
drop policy if exists "principal or active permitted teacher publish notices" on public.notices;
create policy "principal or active permitted teacher publish notices"
on public.notices for insert to authenticated
with check (
  private.is_principal()
  or (
    published_by = auth.uid()
    and exists (
      select 1 from public.profiles p
      where p.user_id = auth.uid() and p.role = 'teacher' and p.is_active is true
    )
    and (
      exists (
        select 1 from public.profiles p
        where p.user_id = auth.uid() and p.can_publish_notices is true
      )
      or (
        coalesce(target_audience,'school') = 'school'
        and (
          (
            coalesce(cardinality(target_student_ids),0) > 0
            and coalesce(cardinality(target_class_ids),0) = 0
            and not exists (
              select 1 from unnest(target_student_ids) as target(student_id)
              where not exists (
                select 1 from public.students s
                where s.id = target.student_id
                  and private.teacher_is_class_incharge_for_class(s.class_id)
              )
            )
          )
          or
          (
            coalesce(cardinality(target_class_ids),0) > 0
            and coalesce(cardinality(target_student_ids),0) = 0
            and not exists (
              select 1 from unnest(target_class_ids) as target(class_id)
              where not private.teacher_is_class_incharge_for_class(target.class_id)
            )
          )
        )
      )
    )
  )
);

-- An individual notice is visible only to linked parents, not the student's own portal login.
create or replace function private.can_read_school_notice(
  p_target_class_ids uuid[],
  p_target_student_ids uuid[],
  p_target_audience text
)
returns boolean
language plpgsql
stable
security definer
set search_path = public, private
as $$
declare
  v_role text;
  v_allowed boolean := false;
begin
  select role into v_role from public.profiles
  where user_id = auth.uid() and is_active is true;
  if v_role in ('principal','super_admin','teacher') then
    return true;
  end if;
  if v_role not in ('parent','student') or coalesce(p_target_audience,'school') <> 'school' then
    return false;
  end if;
  if v_role = 'parent' then
    select exists (
      select 1
      from public.parent_students ps
      join public.parents p on p.id = ps.parent_id
      join public.students s on s.id = ps.student_id
      where p.user_id = auth.uid()
        and (
          (coalesce(cardinality(p_target_student_ids),0) > 0 and s.id = any(p_target_student_ids))
          or
          (coalesce(cardinality(p_target_student_ids),0) = 0 and
            (coalesce(cardinality(p_target_class_ids),0) = 0 or s.class_id = any(p_target_class_ids)))
        )
    ) into v_allowed;
  else
    if coalesce(cardinality(p_target_student_ids),0) > 0 then
      return false;
    end if;
    select exists (
      select 1 from public.students s
      where s.user_id = auth.uid()
        and (coalesce(cardinality(p_target_class_ids),0) = 0 or s.class_id = any(p_target_class_ids))
    ) into v_allowed;
  end if;
  return v_allowed;
end;
$$;
