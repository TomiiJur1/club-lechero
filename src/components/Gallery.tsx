import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Loader2, Images } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Gallery = () => {
  const [dailyItems, setDailyItems] = useState<any[]>([]);
  const [historyItems, setHistoryItems] = useState<any[]>([]);
  const [partnersItems, setPartnersItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Lightbox state
  const [lightboxItems, setLightboxItems] = useState<any[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        // Separa por categoría (si no tiene category, se asume daily por default)
        const daily = data.filter(item => !item.category || item.category === 'daily');
        const history = data.filter(item => item.category === 'history');
        const partners = data.filter(item => item.category === 'partners');

        setDailyItems(daily);
        setHistoryItems(history);
        setPartnersItems(partners);
      }
      setLoading(false);
    };

    fetchItems();
  }, []);

  useEffect(() => {
    if (activeIndex === null || lightboxItems.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev !== null ? (prev + 1) % lightboxItems.length : null));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev !== null ? (prev - 1 + lightboxItems.length) % lightboxItems.length : null));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, lightboxItems.length]);

  const openLightbox = (items: any[], index: number) => {
    setLightboxItems(items);
    setActiveIndex(index);
  };

  return (
    <section id="galeria" className="pt-5 pb-12 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider block mb-3">Galería de Fotos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ayuda que se ve reflejada en acciones</h2>
          <p className="text-lg text-gray-600">
            Cada imagen representa el trabajo de nuestros voluntarios y el cariño de una comunidad unida por una misma causa.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl mx-auto">
            {/* Columna Izquierda: Actividades */}
            <div className="space-y-16">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Actividades</h3>
                <p className="text-gray-600 mt-2">Nuestras acciones y recorrido</p>
              </div>

              {/* Actividades Diarias */}
              <div>
                {dailyItems.length === 0 ? (
                  <div className="text-center py-10 bg-gray-50 rounded-3xl border border-gray-100">
                    <p className="text-gray-500 text-lg">No hay fotos de actividades diarias por el momento.</p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-6">
                    {dailyItems.map((item, index) => (
                      <div
                        key={item.id || index}
                        onClick={() => openLightbox(dailyItems, index)}
                        className="group bg-gray-50 rounded-3xl overflow-hidden border border-gray-100/80 hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
                      >
                        <div className="relative overflow-hidden aspect-[4/3]">
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 bg-white/95 text-gray-800 rounded-full shadow-sm">
                            {item.tag}
                          </span>
                        </div>
                        <div className="p-5">
                          <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors line-clamp-1">
                            {item.title}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Columna Derecha: Socios y Colaboradores */}
            <div className="space-y-16">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Socios y Colaboradores</h3>
                <p className="text-gray-600 mt-2">Quienes hacen posible nuestra labor</p>
              </div>

              <div>
                {partnersItems.length === 0 ? (
                  <div className="text-center py-10 bg-gray-50 rounded-3xl border border-gray-100">
                    <p className="text-gray-500 text-lg">Aún no hay fotos de socios y colaboradores.</p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-6">
                    {partnersItems.map((item, index) => (
                      <div
                        key={item.id || index}
                        onClick={() => openLightbox(partnersItems, index)}
                        className="group bg-white rounded-3xl overflow-hidden border border-gray-100/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
                      >
                        <div className="relative overflow-hidden aspect-[4/3]">
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          {item.tag && (
                            <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 bg-white/95 text-purple-800 rounded-full shadow-sm">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors line-clamp-1">
                            {item.title}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Últimos 10 Años (Caja Histórica) - Centrada abajo */}
          {historyItems.length > 0 && (
            <div className="max-w-4xl mx-auto border-t border-gray-100 pt-10 mt-10">
              <div className="text-center mb-8">
                <h4 className="text-3xl font-bold text-gray-900 mb-3">Últimos 10 años</h4>
                <p className="text-gray-600">Un recorrido por nuestra historia y las actividades que marcaron la diferencia.</p>
              </div>

              <div
                onClick={() => openLightbox(historyItems, 0)}
                className="group relative bg-gray-900 rounded-3xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 aspect-video md:aspect-[21/9]"
              >
                {/* Collage Background */}
                <div className="absolute inset-0 grid grid-cols-3 opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transform">
                  {historyItems.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="h-full w-full">
                      <img src={item.image_url} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  {/* Fill if less than 3 */}
                  {historyItems.length < 3 && Array.from({ length: 3 - historyItems.length }).map((_, idx) => (
                    <div key={`fill-${idx}`} className="h-full w-full">
                      <img src={historyItems[0].image_url} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-center justify-end p-8 md:p-12 text-center">
                  <div className="bg-primary/90 backdrop-blur-sm text-white p-4 rounded-full mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    <Images className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Álbum Histórico</h3>
                  <p className="text-white/80 font-medium text-lg">
                    Ver colección completa ({historyItems.length} {historyItems.length === 1 ? 'foto' : 'fotos'})
                  </p>
                </div>
              </div>
            </div>
          )}
          </>
        )}

      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && lightboxItems.length > 0 && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in"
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
              setActiveIndex((prev) => (prev !== null ? (prev - 1 + lightboxItems.length) % lightboxItems.length : null));
            }}
            className="absolute left-4 sm:left-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 cursor-pointer"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Center Content */}
          <div
            className="max-w-5xl max-h-[90vh] flex flex-col items-center justify-center w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItems[activeIndex].image_url}
              alt={lightboxItems[activeIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl animate-scale-in"
            />
            <div className="mt-6 text-center text-white max-w-2xl px-4">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="text-xs font-semibold px-3 py-1 bg-primary text-white rounded-full uppercase tracking-wider">
                  {lightboxItems[activeIndex].tag}
                </span>
                <span className="text-xs font-medium text-white/50">
                  {activeIndex + 1} de {lightboxItems.length}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{lightboxItems[activeIndex].title}</h3>
              <p className="text-white/70 text-base leading-relaxed">{lightboxItems[activeIndex].description}</p>
            </div>
          </div>

          {/* Navigation - Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev !== null ? (prev + 1) % lightboxItems.length : null));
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
