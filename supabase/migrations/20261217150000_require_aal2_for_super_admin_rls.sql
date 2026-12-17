create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select coalesce(
    public.current_user_role() = 'super_admin'
    and coalesce((auth.jwt() ->> 'aal'), 'aal1') = 'aal2',
    false
  );
$function$;

comment on function public.is_super_admin() is
'Returns true for Super Admin only after Supabase Auth MFA has raised the JWT assurance level to aal2. This protects RLS policies from password-only Super Admin sessions.';
