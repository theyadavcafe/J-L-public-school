create or replace function public.cleanup_academic_year_records(p_academic_year_id uuid, p_records jsonb)
returns jsonb
language plpgsql
set search_path to ''
as $function$
declare
  v_ids uuid[];
  v_expected integer;
  v_found integer;
  v_deleted integer;
  v_result jsonb := '{}'::jsonb;
  v_is_active boolean;
begin
  if not private.is_principal() then
    raise exception 'Only Principal can clean old-session records';
  end if;

  select ay.is_active into v_is_active
  from public.academic_years ay
  where ay.id = p_academic_year_id
  for update;

  if not found then raise exception 'Academic session not found'; end if;
  if v_is_active then
    raise exception 'The active academic session cannot be cleaned. Activate a newer session first.';
  end if;

  if not exists(
    select 1 from public.school_backup_logs
    where academic_year_id = p_academic_year_id
      and created_by = auth.uid()
      and created_at >= now() - interval '24 hours'
  ) then
    raise exception 'A verified full Excel backup from the last 24 hours is required before cleanup';
  end if;

  if p_records is null or jsonb_typeof(p_records) <> 'object' then raise exception 'Invalid cleanup selection'; end if;
  if exists (select 1 from jsonb_object_keys(p_records) as k(key) where k.key not in ('attendance','homework','fee_records','results','timetable','teacher_assignments')) then
    raise exception 'Unknown cleanup category';
  end if;
  if exists (select 1 from jsonb_each(p_records) as e(key,value) where jsonb_typeof(e.value) <> 'array') then
    raise exception 'Each cleanup category must contain an array of record IDs';
  end if;

  v_ids := array(select distinct value::uuid from jsonb_array_elements_text(coalesce(p_records->'attendance','[]'::jsonb)) as t(value));
  v_expected := coalesce(array_length(v_ids,1),0);
  select count(*) into v_found from public.attendance a join public.classes c on c.id=a.class_id where a.id=any(v_ids) and c.academic_year_id=p_academic_year_id;
  if v_found <> v_expected then raise exception 'Attendance selection contains records outside this session'; end if;
  delete from public.attendance where id=any(v_ids);
  get diagnostics v_deleted=row_count;
  v_result := v_result || jsonb_build_object('attendance',v_deleted);

  v_ids := array(select distinct value::uuid from jsonb_array_elements_text(coalesce(p_records->'homework','[]'::jsonb)) as t(value));
  v_expected := coalesce(array_length(v_ids,1),0);
  select count(*) into v_found from public.homework h join public.classes c on c.id=h.class_id where h.id=any(v_ids) and c.academic_year_id=p_academic_year_id;
  if v_found <> v_expected then raise exception 'Homework selection contains records outside this session'; end if;
  delete from public.homework where id=any(v_ids);
  get diagnostics v_deleted=row_count;
  v_result := v_result || jsonb_build_object('homework',v_deleted);

  v_ids := array(select distinct value::uuid from jsonb_array_elements_text(coalesce(p_records->'fee_records','[]'::jsonb)) as t(value));
  v_expected := coalesce(array_length(v_ids,1),0);
  select count(*) into v_found from public.fee_records f where f.id=any(v_ids) and f.academic_year_id=p_academic_year_id;
  if v_found <> v_expected then raise exception 'Fee selection contains records outside this session'; end if;
  delete from public.fee_payments where fee_record_id=any(v_ids);
  get diagnostics v_deleted=row_count;
  v_result := v_result || jsonb_build_object('fee_payments',v_deleted);
  delete from public.fee_records where id=any(v_ids);
  get diagnostics v_deleted=row_count;
  v_result := v_result || jsonb_build_object('fee_records',v_deleted);

  v_ids := array(select distinct value::uuid from jsonb_array_elements_text(coalesce(p_records->'results','[]'::jsonb)) as t(value));
  v_expected := coalesce(array_length(v_ids,1),0);
  select count(*) into v_found from public.results r where r.id=any(v_ids) and r.academic_year_id=p_academic_year_id;
  if v_found <> v_expected then raise exception 'Result selection contains records outside this session'; end if;
  delete from public.results where id=any(v_ids);
  get diagnostics v_deleted=row_count;
  v_result := v_result || jsonb_build_object('results',v_deleted);

  v_ids := array(select distinct value::uuid from jsonb_array_elements_text(coalesce(p_records->'timetable','[]'::jsonb)) as t(value));
  v_expected := coalesce(array_length(v_ids,1),0);
  select count(*) into v_found from public.timetable t join public.classes c on c.id=t.class_id where t.id=any(v_ids) and c.academic_year_id=p_academic_year_id;
  if v_found <> v_expected then raise exception 'Timetable selection contains records outside this session'; end if;
  delete from public.timetable where id=any(v_ids);
  get diagnostics v_deleted=row_count;
  v_result := v_result || jsonb_build_object('timetable',v_deleted);

  v_ids := array(select distinct value::uuid from jsonb_array_elements_text(coalesce(p_records->'teacher_assignments','[]'::jsonb)) as t(value));
  v_expected := coalesce(array_length(v_ids,1),0);
  select count(*) into v_found from public.teacher_assignments ta join public.classes c on c.id=ta.class_id where ta.id=any(v_ids) and c.academic_year_id=p_academic_year_id;
  if v_found <> v_expected then raise exception 'Teacher assignment selection contains records outside this session'; end if;
  delete from public.teacher_assignments where id=any(v_ids);
  get diagnostics v_deleted=row_count;
  v_result := v_result || jsonb_build_object('teacher_assignments',v_deleted);

  return v_result;
end;
$function$;
