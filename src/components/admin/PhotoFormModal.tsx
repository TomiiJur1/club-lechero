import { useState, useRef, useEffect } from 'react';
import { X, Upload, Loader2 } from 'lucide-react';
import { supabase, type GalleryItem } from '../../lib/supabase';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_FILE_SIZE_BYTES,
  extractStorageFilePath,
} from '../../utils/security';
import ImageCropper from './ImageCropper';
import BlurTool from './BlurTool';

interface PhotoFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  itemToEdit?: GalleryItem | null;
  fixedCategory: 'daily' | 'history' | 'partners';
}

const MAX_TITLE_LENGTH = 150;
const MAX_DESCRIPTION_LENGTH = 1000;

const PhotoFormModal = ({
  isOpen,
  onClose,
  onSaved,
  itemToEdit,
  fixedCategory,
}: PhotoFormModalProps) => {
  const [title, setTitle] = useState(itemToEdit?.title || '');
  const [description, setDescription] = useState(itemToEdit?.description || '');

  const [rawImage, setRawImage] = useState<string | null>(null);
  const [croppedBlob, setCroppedBlob] = useState<Blob | null>(null);
  const [croppedPreviewUrl, setCroppedPreviewUrl] = useState<string | null>(
    itemToEdit?.image_url || null
  );

  const [isCropping, setIsCropping] = useState(false);
  const [isBlurring, setIsBlurring] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const setManagedPreviewUrl = (blob: Blob) => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const url = URL.createObjectURL(blob);
    objectUrlRef.current = url;
    setCroppedPreviewUrl(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];

      if (
        !ALLOWED_IMAGE_MIME_TYPES.includes(
          file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
        )
      ) {
        setError('Formato no permitido. Solo se aceptan imágenes JPG, PNG o WebP.');
        e.target.value = '';
        return;
      }

      if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
        setError('La imagen supera el tamaño máximo permitido de 10 MB.');
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setRawImage(reader.result?.toString() || null);
        setIsCropping(true);
      });
      reader.readAsDataURL(file);
    }
  };

  const handleCropDone = (blob: Blob) => {
    setCroppedBlob(blob);
    setManagedPreviewUrl(blob);
    setIsCropping(false);
    setRawImage(null);
    // After crop, go to blur tool
    setIsBlurring(true);
  };

  const handleBlurDone = (blob: Blob) => {
    setCroppedBlob(blob);
    setManagedPreviewUrl(blob);
    setIsBlurring(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!croppedPreviewUrl && !itemToEdit) {
      setError('Por favor, selecciona y recorta una imagen.');
      return;
    }

    const sanitizedTitle = title.trim().slice(0, MAX_TITLE_LENGTH);
    const sanitizedDescription = description.trim().slice(0, MAX_DESCRIPTION_LENGTH);

    setIsSaving(true);

    try {
      let finalImageUrl = itemToEdit?.image_url || '';
      const previousImageUrl = itemToEdit?.image_url || '';

      // Si hay una nueva imagen procesada, subirla al Storage con nombre aleatorio seguro
      if (croppedBlob) {
        const mimeType = ALLOWED_IMAGE_MIME_TYPES.includes(
          croppedBlob.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
        )
          ? croppedBlob.type
          : 'image/jpeg';
        const ext =
          mimeType === 'image/png' ? 'png' : mimeType === 'image/webp' ? 'webp' : 'jpg';
        const randomId =
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
        const fileName = `gallery_${randomId}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from('gallery-images')
          .upload(fileName, croppedBlob, {
            contentType: mimeType,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('gallery-images')
          .getPublicUrl(fileName);

        finalImageUrl = publicUrlData.publicUrl;
      }

      const payload = {
        image_url: finalImageUrl,
        title: sanitizedTitle,
        description: sanitizedDescription,
        category: fixedCategory,
      };

      if (itemToEdit) {
        const { error: dbError } = await supabase
          .from('gallery')
          .update(payload)
          .eq('id', itemToEdit.id);

        if (dbError) throw dbError;

        // Si se reemplazó la imagen, eliminar la imagen anterior del storage
        if (croppedBlob && previousImageUrl && previousImageUrl !== finalImageUrl) {
          const oldPath = extractStorageFilePath(previousImageUrl, 'gallery-images');
          if (oldPath) {
            await supabase.storage.from('gallery-images').remove([oldPath]);
          }
        }
      } else {
        const { error: dbError } = await supabase.from('gallery').insert([payload]);

        if (dbError) throw dbError;
      }

      onSaved();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error(err);
      }
      setError('No se pudo guardar la foto. Verificá tu conexión y permisos de administrador.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-40 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">
              {itemToEdit ? 'Editar Foto' : 'Agregar Nueva Foto'}
              <span
                className={`ml-3 text-xs font-semibold px-2 py-1 rounded-md text-white align-middle ${
                  fixedCategory === 'history'
                    ? 'bg-amber-500'
                    : fixedCategory === 'partners'
                      ? 'bg-purple-500'
                      : 'bg-blue-500'
                }`}
              >
                {fixedCategory === 'history'
                  ? 'Últimos 10 años'
                  : fixedCategory === 'partners'
                    ? 'Socios y Colaboradores'
                    : 'Diaria'}
              </span>
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Image Selection & Preview */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Imagen</label>

              {croppedPreviewUrl ? (
                <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-xl border-2 border-dashed border-gray-300">
                  <img src={croppedPreviewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 text-white opacity-0 hover:opacity-100 flex flex-col items-center justify-center gap-2 transition-opacity font-medium">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/40 transition-colors"
                    >
                      Cambiar Imagen
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsBlurring(true)}
                      className="px-4 py-2 bg-primary/80 rounded-lg hover:bg-primary transition-colors"
                    >
                      Difuminar Rostros
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full max-w-sm aspect-[4/3] border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <Upload className="w-8 h-8 mb-2" />
                  <span className="text-sm font-medium">Click para seleccionar foto</span>
                  <span className="text-xs text-gray-400 mt-1">JPG, PNG o WebP (máx. 10 MB)</span>
                </div>
              )}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                <input
                  type="text"
                  maxLength={MAX_TITLE_LENGTH}
                  placeholder="Título corto (Opcional)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
              <textarea
                rows={3}
                maxLength={MAX_DESCRIPTION_LENGTH}
                placeholder="Breve descripción de la actividad... (Opcional)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {error && (
              <div role="alert" className="text-red-500 text-sm font-medium">
                {error}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-70 flex items-center"
              >
                {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isSaving ? 'Guardando...' : 'Guardar Foto'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {isCropping && rawImage && (
        <ImageCropper
          imageSrc={rawImage}
          onCropDone={handleCropDone}
          onCropCancel={() => {
            setIsCropping(false);
            setRawImage(null);
          }}
        />
      )}

      {isBlurring && croppedPreviewUrl && (
        <BlurTool
          imageSrc={croppedPreviewUrl}
          onSave={handleBlurDone}
          onCancel={() => setIsBlurring(false)}
        />
      )}
    </>
  );
};

export default PhotoFormModal;
