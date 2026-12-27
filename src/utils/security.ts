export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const MAX_IMAGE_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * Valida que una URL de imagen sea segura para renderizar en <img src>.
 * Permite únicamente rutas locales relativas (ej: /images/...) o URLs HTTPS válidas.
 */
export function isSafeImageUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  // Permitir rutas locales relativas, bloqueando protocol-relative URLs (//evil.com)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Extrae de forma segura la ruta interna del archivo dentro de un bucket de Supabase Storage.
 * Descarta query strings y rechaza secuencias de path traversal.
 */
export function extractStorageFilePath(imageUrl: string, bucketName: string): string | null {
  try {
    const parsed = new URL(imageUrl);
    if (parsed.protocol !== 'https:') return null;

    const marker = `/storage/v1/object/public/${bucketName}/`;
    const idx = parsed.pathname.indexOf(marker);
    if (idx === -1) return null;

    const rawPath = decodeURIComponent(parsed.pathname.slice(idx + marker.length));
    if (!rawPath || rawPath.includes('..') || rawPath.startsWith('/')) {
      return null;
    }

    return rawPath;
  } catch {
    return null;
  }
}
