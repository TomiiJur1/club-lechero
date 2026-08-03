import { Truck, Home, ShieldCheck } from 'lucide-react';

const Impact = () => {
  const activities = [
    {
      title: 'Colecta de Leche y Alimentos',
      description: 'Realizamos campañas continuas para reunir leche y alimentos no perecederos, asegurando que los merenderos tengan lo esencial para la merienda.',
      image: '/images/food_collection_1785784673693.png',
    },
    {
      title: 'Donación de Ropa y Calzado',
      description: 'Juntamos prendas y abrigo en buen estado para proteger del frío a cientos de niños y familias en situación de vulnerabilidad.',
      image: '/images/clothes_donation_1785784754919.png',
    },
    {
      title: 'Kits y Útiles Escolares',
      description: 'Armamos mochilas y kits escolares para que los chicos puedan asistir a clases con todas las herramientas necesarias para aprender.',
      image: '/images/school_supplies_1785784802504.png',
    },
    {
      title: 'Apoyo a Comedores y Hogares',
      description: 'Visitamos de forma regular merenderos, hogares y comedores de San Rafael, brindando recursos y acompañamiento constante.',
      image: '/images/community_support_1785784904888.png',
    }
  ];

  return (
    <section id="impacto" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestras Actividades</h2>
          <p className="text-lg text-gray-600">
            En Club Lechero trabajamos día a día para transformar la realidad de cientos de niños, construyendo puentes entre quienes desean ayudar y quienes más lo necesitan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          {activities.map((activity, index) => (
            <div 
              key={index} 
              className="flex flex-col rounded-3xl bg-white border border-gray-100 overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(59,130,246,0.15)] transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80"></div>
                <h3 className="absolute bottom-6 left-6 right-6 text-2xl font-bold text-white leading-tight">
                  {activity.title}
                </h3>
              </div>
              <div className="p-8 flex-grow">
                <p className="text-gray-600 leading-relaxed text-lg">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;

