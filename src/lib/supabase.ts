import { createClient, type User } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

// IMPORTANTE: Nunca usar la clave service_role en variables VITE_*.
// Solo debe utilizarse la clave pública (anon / publishable) protegida por RLS en Supabase.
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseKey &&
  supabaseUrl.startsWith('https://')
);

if (!isSupabaseConfigured && import.meta.env.DEV) {
  console.warn(
    'Supabase no está configurado correctamente. Verifica VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env.'
  );
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  }
);

/**
 * Verifica que el usuario autenticado posea el rol "admin" en app_metadata.
 * Nunca se usa user_metadata para autorización porque es editable por el usuario.
 */
export function isAdminUser(user: User | null | undefined): boolean {
  return user?.app_metadata?.role === 'admin';
}

// Definición de tipos para la base de datos
export interface GalleryItem {
  id: number;
  image_url: string;
  title: string;
  description: string;
  created_at: string;
  category?: 'daily' | 'history' | 'partners';
}
