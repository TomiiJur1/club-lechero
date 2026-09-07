import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Definición de tipos para la base de datos
export interface GalleryItem {
  id: number;
  image_url: string;
  tag: string;
  title: string;
  description: string;
  created_at: string;
  category?: 'daily' | 'history' | 'partners';
}
