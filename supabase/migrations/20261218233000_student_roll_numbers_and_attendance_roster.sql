-- Add per-class student roll numbers and simplify attendance marking.
-- Applied to the connected Supabase project on 2026-12-18; kept in source control.

ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS roll_number integer;

WITH ranked AS (
  SELECT id,
         row_number() OVER (
           PARTITION BY class_id
           ORDER BY created_at, admission_number, id
         ) AS rn
  FROM public.students
  WHERE class_id IS NOT NULL AND roll_number IS NULL
)
UPDATE public.students s
SET roll_number = ranked.rn
FROM ranked
WHERE s.id = ranked.id;

CREATE UNIQUE INDEX IF NOT EXISTS students_class_roll_number_unique
  ON public.students(class_id, roll_number)
  WHERE class_id IS NOT NULL AND roll_number IS NOT NULL;

CREATE INDEX IF NOT EXISTS students_class_roll_number_order_idx
  ON public.students(class_id, roll_number, full_name)
  WHERE status = 'active';

CREATE OR REPLACE FUNCTION public.teacher_create_student_for_incharge(p_student jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, private
AS $function$
DECLARE
  v_class_id uuid;
  v_student_id uuid;
  v_admission_number text;
  v_full_name text;
  v_roll_number integer;
BEGIN
  IF auth.uid() IS NULL OR coalesce(private.current_user_role(), '') <> 'teacher' THEN
    RAISE EXCEPTION 'Only a Teacher can use this admission option.';
  END IF;

  v_class_id := nullif(p_student->>'class_id','')::uuid;
  v_admission_number := nullif(trim(p_student->>'admission_number'),'');
  v_full_name := nullif(trim(p_student->>'full_name'),'');
  v_roll_number := nullif(trim(p_student->>'roll_number'),'')::integer;

  IF v_class_id IS NULL OR v_admission_number IS NULL OR v_full_name IS NULL
     OR v_roll_number IS NULL OR v_roll_number < 1 THEN
    RAISE EXCEPTION 'Class, admission number, student name and a positive roll number are required.';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.teacher_assignments ta
    JOIN public.classes c ON c.id = ta.class_id
    JOIN public.academic_years ay ON ay.id = c.academic_year_id AND ay.is_active IS TRUE
    WHERE ta.teacher_user_id = auth.uid()
      AND ta.class_id = v_class_id
      AND ta.is_class_incharge IS TRUE
      AND c.is_active IS TRUE
  ) THEN
    RAISE EXCEPTION 'You can add students only to your active Class In-charge class.';
  END IF;

  INSERT INTO public.students (
    admission_number, full_name, date_of_birth, gender, admission_date,
    class_id, roll_number, father_name, father_phone, mother_name, mother_phone,
    guardian_name, guardian_relation, guardian_phone, address,
    emergency_contact_name, emergency_contact_phone, status
  ) VALUES (
    v_admission_number, v_full_name,
    nullif(p_student->>'date_of_birth','')::date,
    nullif(p_student->>'gender',''),
    nullif(p_student->>'admission_date','')::date,
    v_class_id, v_roll_number,
    nullif(trim(p_student->>'father_name'),''),
    nullif(trim(p_student->>'father_phone'),''),
    nullif(trim(p_student->>'mother_name'),''),
    nullif(trim(p_student->>'mother_phone'),''),
    nullif(trim(p_student->>'guardian_name'),''),
    nullif(trim(p_student->>'guardian_relation'),''),
    nullif(trim(p_student->>'guardian_phone'),''),
    nullif(trim(p_student->>'address'),''),
    nullif(trim(p_student->>'emergency_contact_name'),''),
    nullif(trim(p_student->>'emergency_contact_phone'),''),
    'active'
  )
  RETURNING id INTO v_student_id;

  RETURN jsonb_build_object(
    'success', true,
    'student_id', v_student_id,
    'class_id', v_class_id,
    'roll_number', v_roll_number
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.teacher_create_student_for_incharge(jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.teacher_create_student_for_incharge(jsonb) TO authenticated, service_role;
