import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (!error && data) {
        setItems(data);
      }
      setLoading(false);
    };
    
    fetchItems();
  }, []);

  useEffect(() => {
    if (activeIndex === null || items.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev !== null ? (prev + 1) % items.length : null));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length]);

  return (
    <section id="galeria" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider block mb-3">Galería de Fotos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ayuda que se ve reflejada en acciones</h2>
          <p className="text-lg text-gray-600">
            Cada imagen representa el trabajo de nuestros voluntarios y el cariño de una comunidad unida por una misma causa.
          </p>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">La galería de fotos está vacía por el momento.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {items.map((item, index) => (
              <div 
                key={item.id || index} 
                onClick={() => setActiveIndex(index)}
                className="group bg-gray-50 rounded-3xl overflow-hidden border border-gray-100/80 hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/3] sm:aspect-square lg:aspect-[4/3]">
                  <img 
                    src={item.image_url} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 bg-white/95 text-gray-800 rounded-full shadow-sm">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveIndex(null)}
        >
          {/* Close button */}
          <button 
            onClick={() => setActiveIndex(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation - Prev */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null));
            }}
            className="absolute left-4 sm:left-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 cursor-pointer"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Center Content */}
          <div 
            className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={items[activeIndex].image_url} 
              alt={items[activeIndex].title} 
              className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl animate-scale-in"
            />
            <div className="mt-5 text-center text-white max-w-xl px-4">
              <span className="text-xs font-semibold px-3 py-1 bg-primary text-white rounded-full uppercase tracking-wider mb-2.5 inline-block">
                {items[activeIndex].tag}
              </span>
              <h3 className="text-xl font-bold">{items[activeIndex].title}</h3>
              <p className="text-white/70 text-sm mt-1.5 leading-relaxed">{items[activeIndex].description}</p>
            </div>
          </div>

          {/* Navigation - Next */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev !== null ? (prev + 1) % items.length : null));
            }}
            className="absolute right-4 sm:right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 cursor-pointer"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
