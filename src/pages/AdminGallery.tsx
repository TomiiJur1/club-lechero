import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import { supabase, type GalleryItem } from '../lib/supabase';
import PhotoFormModal from '../components/admin/PhotoFormModal';

const AdminGallery = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const isAuth = localStorage.getItem('admin_auth');
    if (isAuth !== 'true') {
      navigate('/login-secreto');
    } else {
      fetchItems();
    }
  }, [navigate]);

  const fetchItems = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      console.error('Error fetching gallery:', error);
    } else {
      setItems(data || []);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    navigate('/login-secreto');
  };

  const handleDelete = async (item: GalleryItem) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar "${item.title}"?`)) {
      // Borrar de la base de datos
      const { error: dbError } = await supabase
        .from('gallery')
        .delete()
        .eq('id', item.id);
        
      if (dbError) {
        alert('Error al borrar de la base de datos.');
        return;
      }
      
      // Intentar borrar del Storage (opcional pero recomendado)
      try {
        const urlParts = item.image_url.split('/');
        const fileName = urlParts[urlParts.length - 1];
        await supabase.storage.from('gallery-images').remove([fileName]);
      } catch (e) {
        console.error('Error al borrar la imagen del storage', e);
      }

      fetchItems();
    }
  };

  const openNewModal = () => {
    setItemToEdit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryItem) => {
    setItemToEdit(item);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestor de Galería</h1>
            <p className="text-gray-500 mt-1">Administra las fotos que se ven en la página principal.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cerrar Sesión
            </button>
            <button 
              onClick={openNewModal}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium flex items-center gap-2 shadow-sm"
            >
              <Plus className="w-5 h-5" />
              Nueva Foto
            </button>
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <ImageIcon className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No hay fotos en la galería</h3>
            <p className="text-gray-500 mb-6">Aún no has agregado ninguna foto. Haz clic en "Nueva Foto" para comenzar.</p>
            <button 
              onClick={openNewModal}
              className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-medium"
            >
              Agregar la primera foto
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 group flex flex-col">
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
                    <span className="text-xs font-semibold px-2 py-1 bg-black/60 text-white rounded-md backdrop-blur-sm">
                      {item.tag}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-1 text-white rounded-md backdrop-blur-sm ${item.category === 'history' ? 'bg-amber-500/80' : 'bg-blue-500/80'}`}>
                      {item.category === 'history' ? 'Últimos 10 años' : 'Diaria'}
                    </span>
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <PhotoFormModal
          isOpen={isModalOpen}
          itemToEdit={itemToEdit}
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
