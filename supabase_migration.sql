-- Copia y pega esto en el SQL Editor de tu panel de Supabase y ejecútalo.

-- Añadir la columna 'category' a la tabla 'gallery'
ALTER TABLE public.gallery
ADD COLUMN IF NOT EXISTS category text DEFAULT 'daily';

-- Asegurar que las fotos existentes queden como diarias
UPDATE public.gallery SET category = 'daily' WHERE category IS NULL;
