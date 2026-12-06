CREATE TABLE public.rak_rotation_active_names (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  active_names text[]
);
ALTER TABLE public.rak_rotation_active_names ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.rak_rotation_active_names FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.rak_rotation_active_names TO anon, authenticated;
CREATE POLICY rak_rotation_active_names_read ON public.rak_rotation_active_names
  FOR SELECT TO anon, authenticated USING (true);
CREATE FUNCTION private.rak_refresh_rotation_active_names() RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = '' AS $$
  INSERT INTO public.rak_rotation_active_names AS p (singleton, active_names)
  VALUES (true, (
    SELECT ARRAY(
      SELECT DISTINCT trim(CASE WHEN jsonb_typeof(w) = 'string' THEN w #>> '{}' ELSE w->>'name' END)
      FROM jsonb_array_elements(CASE
        WHEN jsonb_typeof(m.settings_json->'workers') = 'array' THEN m.settings_json->'workers'
        WHEN jsonb_typeof(m.settings_json->'names') = 'array' THEN m.settings_json->'names'
        ELSE '[]'::jsonb END) AS e(w)
      WHERE trim(COALESCE(CASE WHEN jsonb_typeof(w) = 'string' THEN w #>> '{}' ELSE w->>'name' END,'')) <> ''
        AND lower(trim(COALESCE(CASE WHEN w ? 'active' THEN w->>'active'
          WHEN w ? 'enabled' THEN w->>'enabled' WHEN w ? 'isActive' THEN w->>'isActive' ELSE 'true' END,'true')))
          NOT IN ('false','0','ne','no','off','inactive')
      ORDER BY 1
    )
    FROM public.machine_settings m WHERE m.machine_key = 'WORKER_ROSTER_SETTINGS' LIMIT 1
  ))
  ON CONFLICT (singleton) DO UPDATE SET active_names = EXCLUDED.active_names
    WHERE p.active_names IS DISTINCT FROM EXCLUDED.active_names;
$$;
REVOKE ALL ON FUNCTION private.rak_refresh_rotation_active_names() FROM PUBLIC, anon, authenticated;
CREATE FUNCTION private.rak_rotation_active_names_trigger() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF (TG_OP <> 'INSERT' AND OLD.machine_key = 'WORKER_ROSTER_SETTINGS')
     OR (TG_OP <> 'DELETE' AND NEW.machine_key = 'WORKER_ROSTER_SETTINGS') THEN
    PERFORM private.rak_refresh_rotation_active_names();
  END IF;
  RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.rak_rotation_active_names_trigger() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER rak_rotation_active_names_sync AFTER INSERT OR UPDATE OR DELETE
ON public.machine_settings FOR EACH ROW EXECUTE FUNCTION private.rak_rotation_active_names_trigger();
SELECT private.rak_refresh_rotation_active_names();
ALTER PUBLICATION supabase_realtime ADD TABLE public.rak_rotation_active_names;
NOTIFY pgrst, 'reload schema';
