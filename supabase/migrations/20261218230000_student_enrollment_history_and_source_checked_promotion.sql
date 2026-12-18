-- Keep student enrollment history aligned with the student's current class/status.
-- This migration was applied directly to the connected Supabase project on 2026-12-18;
-- the statements are also kept here for reproducible source control.

CREATE OR REPLACE FUNCTION public.sync_student_enrollment_on_insert()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public
AS $function$
DECLARE
  v_new_year uuid;
  v_old_year uuid;
  v_enrollment_status text;
BEGIN
  v_enrollment_status := CASE lower(coalesce(NEW.status, 'active'))
    WHEN 'left' THEN 'left'
    WHEN 'inactive' THEN 'inactive'
    WHEN 'transferred' THEN 'transferred'
    WHEN 'graduated' THEN 'completed'
    ELSE 'active'
  END;

  IF TG_OP = 'UPDATE' THEN
    IF NEW.class_id IS NOT DISTINCT FROM OLD.class_id
       AND NEW.status IS NOT DISTINCT FROM OLD.status THEN
      RETURN NEW;
    END IF;
    IF OLD.class_id IS NOT NULL THEN
      SELECT c.academic_year_id INTO v_old_year
      FROM public.classes c WHERE c.id = OLD.class_id;
    END IF;
  END IF;

  IF NEW.class_id IS NOT NULL THEN
    SELECT c.academic_year_id INTO v_new_year
    FROM public.classes c WHERE c.id = NEW.class_id;
  END IF;

  IF TG_OP = 'UPDATE' AND v_old_year IS NOT NULL
     AND (v_new_year IS NULL OR v_old_year <> v_new_year) THEN
    UPDATE public.student_enrollments
       SET enrollment_status = CASE
         WHEN lower(coalesce(NEW.status,'')) = 'left' THEN 'left'
         WHEN lower(coalesce(NEW.status,'')) = 'inactive' THEN 'inactive'
         WHEN lower(coalesce(NEW.status,'')) = 'transferred' THEN 'transferred'
         ELSE 'completed'
       END
     WHERE student_id = NEW.id
       AND academic_year_id = v_old_year
       AND enrollment_status = 'active';
  END IF;

  IF v_new_year IS NOT NULL THEN
    INSERT INTO public.student_enrollments
      (student_id, academic_year_id, class_id, enrollment_status, created_by)
    VALUES
      (NEW.id, v_new_year, NEW.class_id, v_enrollment_status, auth.uid())
    ON CONFLICT (student_id, academic_year_id)
    DO UPDATE SET
      class_id = EXCLUDED.class_id,
      enrollment_status = EXCLUDED.enrollment_status;
  END IF;

  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS students_create_enrollment ON public.students;
DROP TRIGGER IF EXISTS students_sync_enrollment ON public.students;
CREATE TRIGGER students_sync_enrollment
AFTER INSERT OR UPDATE OF class_id, status
ON public.students
FOR EACH ROW
EXECUTE FUNCTION public.sync_student_enrollment_on_insert();

REVOKE ALL ON FUNCTION public.principal_promote_students(uuid, uuid[]) FROM PUBLIC, anon, authenticated;
DROP FUNCTION IF EXISTS public.principal_promote_students(uuid, uuid[]);

CREATE FUNCTION public.principal_promote_students(
  p_source_year_id uuid,
  p_target_class_id uuid,
  p_student_ids uuid[]
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, private
AS $function$
DECLARE
  v_target public.classes%rowtype;
  v_active_year uuid;
  v_count integer := 0;
  v_skipped integer := 0;
  v_student uuid;
BEGIN
  IF auth.uid() IS NULL OR NOT private.is_principal() THEN
    RAISE EXCEPTION 'Only the Principal can promote students.';
  END IF;

  IF p_source_year_id IS NULL OR p_target_class_id IS NULL
     OR p_student_ids IS NULL OR cardinality(p_student_ids) = 0 THEN
    RAISE EXCEPTION 'Select a previous session, a target class, and at least one student.';
  END IF;

  SELECT id INTO v_active_year
  FROM public.academic_years
  WHERE is_active = true
  LIMIT 1;

  IF v_active_year IS NULL OR v_active_year = p_source_year_id THEN
    RAISE EXCEPTION 'Source must be a previous session and a different active target session must exist.';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.academic_years
    WHERE id = p_source_year_id AND is_active = false
  ) THEN
    RAISE EXCEPTION 'Selected source session is not a previous inactive session.';
  END IF;

  SELECT * INTO v_target
  FROM public.classes
  WHERE id = p_target_class_id AND is_active = true
  FOR UPDATE;

  IF NOT FOUND OR v_target.academic_year_id IS DISTINCT FROM v_active_year THEN
    RAISE EXCEPTION 'Target class must belong to the active academic session.';
  END IF;

  FOREACH v_student IN ARRAY p_student_ids LOOP
    PERFORM 1
    FROM public.students
    WHERE id = v_student AND lower(coalesce(status,'')) = 'active'
    FOR UPDATE;

    IF NOT FOUND THEN
      v_skipped := v_skipped + 1;
      CONTINUE;
    END IF;

    IF NOT EXISTS (
      SELECT 1 FROM public.student_enrollments se
      WHERE se.student_id = v_student
        AND se.academic_year_id = p_source_year_id
        AND se.enrollment_status = 'active'
    ) THEN
      v_skipped := v_skipped + 1;
      CONTINUE;
    END IF;

    INSERT INTO public.student_enrollments
      (student_id, academic_year_id, class_id, enrollment_status, created_by)
    VALUES
      (v_student, v_active_year, p_target_class_id, 'active', auth.uid())
    ON CONFLICT (student_id, academic_year_id) DO NOTHING;

    IF FOUND THEN
      UPDATE public.student_enrollments
         SET enrollment_status = 'completed'
       WHERE student_id = v_student
         AND academic_year_id = p_source_year_id
         AND enrollment_status = 'active';

      UPDATE public.students SET class_id = p_target_class_id WHERE id = v_student;
      v_count := v_count + 1;
    ELSE
      v_skipped := v_skipped + 1;
    END IF;
  END LOOP;

  RETURN jsonb_build_object(
    'success', true,
    'promoted', v_count,
    'skipped', v_skipped,
    'source_academic_year_id', p_source_year_id,
    'target_class_id', p_target_class_id,
    'academic_year_id', v_active_year
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.principal_promote_students(uuid, uuid, uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.principal_promote_students(uuid, uuid, uuid[]) TO authenticated, service_role;
