import { useState, useRef } from 'react';
import { X, Upload, Loader2 } from 'lucide-react';
import { supabase, type GalleryItem } from '../../lib/supabase';
import ImageCropper from './ImageCropper';
import BlurTool from './BlurTool';

interface PhotoFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  itemToEdit?: GalleryItem | null;
}

const PhotoFormModal = ({ isOpen, onClose, onSaved, itemToEdit }: PhotoFormModalProps) => {
  const [tag, setTag] = useState(itemToEdit?.tag || '');
  const [title, setTitle] = useState(itemToEdit?.title || '');
  const [description, setDescription] = useState(itemToEdit?.description || '');
  const [category, setCategory] = useState<'daily' | 'history'>(itemToEdit?.category || 'daily');
  
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [croppedBlob, setCroppedBlob] = useState<Blob | null>(null);
  const [croppedPreviewUrl, setCroppedPreviewUrl] = useState<string | null>(itemToEdit?.image_url || null);
  
  const [isCropping, setIsCropping] = useState(false);
  const [isBlurring, setIsBlurring] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setRawImage(reader.result?.toString() || null);
        setIsCropping(true);
      });
      reader.readAsDataURL(file);
    }
  };

  const handleCropDone = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    setCroppedPreviewUrl(url);
    setIsCropping(false);
    setRawImage(null);
    // After crop, go to blur tool
    setIsBlurring(true);
  };

  const handleBlurDone = (blob: Blob) => {
    setCroppedBlob(blob);
    setCroppedPreviewUrl(URL.createObjectURL(blob));
    setIsBlurring(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!croppedPreviewUrl && !itemToEdit) {
      setError('Por favor, selecciona y recorta una imagen.');
      return;
    }

    setIsSaving(true);
    
    try {
      let finalImageUrl = itemToEdit?.image_url || '';

      // Si hay una nueva imagen procesada, subirla al Storage
      if (croppedBlob) {
        const fileName = `gallery_${Date.now()}.jpg`;
        const { error: uploadError } = await supabase.storage
          .from('gallery-images')
          .upload(fileName, croppedBlob, {
            contentType: 'image/jpeg',
            upsert: true
          });

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('gallery-images')
          .getPublicUrl(fileName);

        finalImageUrl = publicUrlData.publicUrl;
      }

      const payload = {
        image_url: finalImageUrl,
        tag,
        title,
        description,
        category
      };

      if (itemToEdit) {
        // Update
        const { error: dbError } = await supabase
          .from('gallery')
          .update(payload)
          .eq('id', itemToEdit.id);
          
        if (dbError) throw dbError;
      } else {
        // Insert
        const { error: dbError } = await supabase
          .from('gallery')
          .insert([payload]);
          
        if (dbError) throw dbError;
      }

      onSaved();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error al guardar. Verifica la consola.');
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
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as 'daily' | 'history')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white"
                >
                  <option value="daily">Actividad Diaria</option>
                  <option value="history">Últimos 10 años</option>
                </select>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Etiqueta (Tag)</label>
                <input 
                  type="text"
                  required
                  placeholder="Ej: Colecta"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  value={tag}
                  onChange={e => setTag(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
              <input 
                type="text"
                required
                placeholder="Título corto"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
              <textarea 
                required
                rows={3}
                placeholder="Breve descripción de la actividad..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>

            {error && <div className="text-red-500 text-sm font-medium">{error}</div>}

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
