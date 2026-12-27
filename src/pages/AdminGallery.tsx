import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import { supabase, type GalleryItem } from '../lib/supabase';
import { extractStorageFilePath, isSafeImageUrl } from '../utils/security';
import PhotoFormModal from '../components/admin/PhotoFormModal';

const AdminGallery = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<GalleryItem | null>(null);
  const [modalCategory, setModalCategory] = useState<'daily' | 'history' | 'partners'>('daily');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    setErrorMessage('');
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      if (import.meta.env.DEV) {
        console.error('Error fetching gallery:', error);
      }
      setErrorMessage('No se pudieron cargar las fotos de la galería.');
    } else {
      setItems((data || []).filter((item) => isSafeImageUrl(item.image_url)));
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('admin_auth');
    navigate('/login-secreto', { replace: true });
  };

  const handleDelete = async (item: GalleryItem) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar "${item.title || 'esta foto'}"?`)) {
      const { error: dbError } = await supabase
        .from('gallery')
        .delete()
        .eq('id', item.id);

      if (dbError) {
        setErrorMessage('Error al eliminar la foto. Verificá tus permisos de administrador.');
        return;
      }

      const storagePath = extractStorageFilePath(item.image_url, 'gallery-images');
      if (storagePath) {
        const { error: storageError } = await supabase.storage
          .from('gallery-images')
          .remove([storagePath]);

        if (storageError && import.meta.env.DEV) {
          console.error('Error al borrar la imagen del storage:', storageError);
        }
      }

      fetchItems();
    }
  };

  const openNewModal = (category: 'daily' | 'history' | 'partners') => {
    setItemToEdit(null);
    setModalCategory(category);
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryItem) => {
    setItemToEdit(item);
    setModalCategory(item.category || 'daily');
    setIsModalOpen(true);
  };

  const dailyItems = items.filter((i) => !i.category || i.category === 'daily');
  const historyItems = items.filter((i) => i.category === 'history');
  const partnersItems = items.filter((i) => i.category === 'partners');

  const renderGrid = (
    galleryItems: GalleryItem[],
    categoryName: string,
    categoryValue: 'daily' | 'history' | 'partners'
  ) => {
    if (galleryItems.length === 0) {
      return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center mb-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <ImageIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            No hay fotos en la sección {categoryName}
          </h3>
          <p className="text-gray-500 mb-6">Aún no has agregado ninguna foto en esta sección.</p>
          <button
            onClick={() => openNewModal(categoryValue)}
            className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-medium"
          >
            Agregar la primera foto
          </button>
        </div>
      );
    }

    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {galleryItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 group flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
              <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEditModal(item)}
                  className="p-2 bg-white/90 hover:bg-white text-gray-700 rounded-lg shadow-sm backdrop-blur-sm transition-colors"
                  title="Editar"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item)}
                  className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg shadow-sm backdrop-blur-sm transition-colors"
                  title="Eliminar"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <span className="absolute bottom-2 left-2 flex gap-2">
                <span
                  className={`text-xs font-semibold px-2 py-1 text-white rounded-md backdrop-blur-sm ${
                    item.category === 'history'
                      ? 'bg-amber-500/80'
                      : item.category === 'partners'
                        ? 'bg-purple-500/80'
                        : 'bg-blue-500/80'
                  }`}
                >
                  {item.category === 'history'
                    ? 'Últimos 10 años'
                    : item.category === 'partners'
                      ? 'Socios y Colab.'
                      : 'Diaria'}
                </span>
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">
                {item.title || 'Sin título'}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestor de Galería</h1>
            <p className="text-gray-500 mt-1">
              Administra las fotos que se ven en la página principal.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mb-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium"
          >
            {errorMessage}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Actividades Diarias */}
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Actividades Diarias</h2>
              <button
                onClick={() => openNewModal('daily')}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-5 h-5" />
                Agregar Foto Diaria
              </button>
            </div>
            {renderGrid(dailyItems, 'Actividades Diarias', 'daily')}

            <div className="h-px bg-gray-200 w-full my-10"></div>

            {/* Últimos 10 Años */}
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Álbum: Últimos 10 Años</h2>
              <button
                onClick={() => openNewModal('history')}
                className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors font-medium flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-5 h-5" />
                Agregar Foto Histórica
              </button>
            </div>
            {renderGrid(historyItems, 'Últimos 10 Años', 'history')}

            <div className="h-px bg-gray-200 w-full my-10"></div>

            {/* Socios y Colaboradores */}
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Socios y Colaboradores</h2>
              <button
                onClick={() => openNewModal('partners')}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors font-medium flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-5 h-5" />
                Agregar Foto a Socios
              </button>
            </div>
            {renderGrid(partnersItems, 'Socios y Colaboradores', 'partners')}
          </>
        )}
      </div>

      {isModalOpen && (
        <PhotoFormModal
          isOpen={isModalOpen}
          itemToEdit={itemToEdit}
          fixedCategory={modalCategory}
          onClose={() => setIsModalOpen(false)}
          onSaved={() => {
            setIsModalOpen(false);
            fetchItems();
          }}
        />
      )}
    </div>
  );
};

export default AdminGallery;
