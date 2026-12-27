-- ============================================================================
-- Script de Seguridad para Supabase (Club Lechero)
-- ============================================================================
-- Ejecutar en el SQL Editor de tu proyecto de Supabase (cuando esté activo).
--
-- PASOS PREVIOS EN EL PANEL DE SUPABASE:
-- 1. Ir a Authentication -> Providers -> Email y asegurarse de que Email esté activo.
-- 2. Ir a Authentication -> Sign In / Up y DESACTIVAR "Allow new users to sign up"
--    para impedir que terceros se registren en tu proyecto.
-- 3. Ir a Authentication -> Users -> "Add user" -> "Create new user" y crear
--    tu cuenta administradora con email y contraseña fuerte.
-- 4. Ejecutar este script completo y luego asignar el rol admin (ver final del archivo).
-- ============================================================================

-- 1. Habilitar Row Level Security (RLS) en la tabla gallery
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;

-- 2. Restricciones de integridad y validación de datos en la tabla gallery
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'gallery_category_check'
  ) THEN
    ALTER TABLE public.gallery
      ADD CONSTRAINT gallery_category_check
      CHECK (category IN ('daily', 'history', 'partners'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'gallery_title_length_check'
  ) THEN
    ALTER TABLE public.gallery
      ADD CONSTRAINT gallery_title_length_check
      CHECK (title IS NULL OR char_length(title) <= 150);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'gallery_description_length_check'
  ) THEN
    ALTER TABLE public.gallery
      ADD CONSTRAINT gallery_description_length_check
      CHECK (description IS NULL OR char_length(description) <= 1000);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'gallery_image_url_https_check'
  ) THEN
    ALTER TABLE public.gallery
      ADD CONSTRAINT gallery_image_url_https_check
      CHECK (image_url ~ '^https://');
  END IF;
END $$;

-- 3. Eliminar políticas previas inseguras en public.gallery (si existieran)
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'gallery'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.gallery', pol.policyname);
  END LOOP;
END $$;

-- 4. Políticas RLS seguras para public.gallery
-- Lectura pública (solo SELECT) para mostrar la galería en la web
CREATE POLICY "gallery_public_read"
  ON public.gallery
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Escritura (INSERT / UPDATE / DELETE) restringida EXCLUSIVAMENTE a admins autenticados.
-- Se usa app_metadata (no editable por el usuario) y (SELECT auth.jwt()) por rendimiento.
CREATE POLICY "gallery_admin_insert"
  ON public.gallery
  FOR INSERT
  TO authenticated
  WITH CHECK (
    ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "gallery_admin_update"
  ON public.gallery
  FOR UPDATE
  TO authenticated
  USING (
    ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "gallery_admin_delete"
  ON public.gallery
  FOR DELETE
  TO authenticated
  USING (
    ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

-- 5. Endurecer el bucket de Storage 'gallery-images'
-- Limitar tamaño máximo a 5 MB y permitir únicamente imágenes JPEG, PNG y WebP (sin SVG)
UPDATE storage.buckets
SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']
WHERE id = 'gallery-images';

-- Eliminar políticas previas del bucket gallery-images que pudieran permitir subida pública
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND (
        COALESCE(qual, '') ILIKE '%gallery-images%'
        OR COALESCE(with_check, '') ILIKE '%gallery-images%'
      )
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON storage.objects', pol.policyname);
  END LOOP;
END $$;

-- Lectura pública de imágenes del bucket
CREATE POLICY "gallery_images_public_read"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'gallery-images');

-- Subida, actualización (necesaria para upsert) y borrado SOLO para admins autenticados
CREATE POLICY "gallery_images_admin_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'gallery-images'
    AND ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "gallery_images_admin_update"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'gallery-images'
    AND ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    bucket_id = 'gallery-images'
    AND ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "gallery_images_admin_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'gallery-images'
    AND ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

-- ============================================================================
-- 6. ASIGNAR ROL ADMIN A TU USUARIO (reemplazar el correo y ejecutar aparte)
-- ============================================================================
-- UPDATE auth.users
-- SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
-- WHERE email = 'tu-correo-admin@ejemplo.com';
