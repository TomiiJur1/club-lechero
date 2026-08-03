const Gallery = () => {
  const items = [
    {
      image: '/images/food_collection_1785784673693.png',
      tag: 'Colecta',
      title: 'Campañas de Alimentos',
      description: 'Colectas periódicas de leche en polvo y alimentos no perecederos en supermercados de la ciudad.',
    },
    {
      image: '/images/clothes_donation_1785784754919.png',
      tag: 'Abrigo',
      title: 'Campaña de Invierno',
      description: 'Clasificación y entrega de ropa de abrigo y calzado para proteger a las familias de las bajas temperaturas.',
    },
    {
      image: '/images/school_supplies_1785784802504.png',
      tag: 'Educación',
      title: 'Vuelta a Clases',
      description: 'Distribución de kits de útiles y mochilas escolares para garantizar el inicio de clases de cada niño.',
    },
    {
      image: '/images/community_support_1785784904888.png',
      tag: 'Comunidad',
      title: 'Entrega en Merenderos',
      description: 'El momento en que toda la ayuda llega a destino. Recorremos mensualmente los merenderos para entregar insumos.',
    },
  ];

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
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="group bg-gray-50 rounded-3xl overflow-hidden border border-gray-100/80 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative overflow-hidden aspect-[4/3] sm:aspect-square lg:aspect-[4/3]">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 bg-white/95 text-gray-800 rounded-full shadow-sm">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
