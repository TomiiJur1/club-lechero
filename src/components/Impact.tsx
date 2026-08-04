import { Milk } from 'lucide-react';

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

  const mainActivity = activities[0];
  const secondaryActivities = activities.slice(1);

  return (
    <section id="impacto" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestras Actividades</h2>
          <p className="text-lg text-gray-600">
            En Club Lechero trabajamos día a día para transformar la realidad de cientos de niños, construyendo puentes entre quienes desean ayudar y quienes más lo necesitan.
          </p>
        </div>

        {/* Actividad Principal: Colecta de Leche */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="flex flex-col md:flex-row rounded-3xl bg-white border-2 border-primary/20 overflow-hidden shadow-[0_10px_30px_-10px_rgba(59,130,246,0.15)] hover:shadow-[0_15px_40px_-10px_rgba(59,130,246,0.25)] transition-all duration-300 transform hover:-translate-y-1 group">
            <div className="relative md:w-1/2 h-72 md:h-auto overflow-hidden">
              <img 
                src={mainActivity.image} 
                alt={mainActivity.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/60 md:from-black/40 to-transparent opacity-80"></div>
            </div>
            
            <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
              <div className="flex">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold bg-primary/10 text-primary mb-4 border border-primary/20">
                  <Milk className="w-4 h-4" />
                  Actividad Principal
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-4">
                {mainActivity.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {mainActivity.description}
              </p>
            </div>
          </div>
        </div>

        {/* Separator / Subheading for Secondary Activities */}
        <div className="text-center mb-10">
          <span className="h-px w-24 bg-gray-200 inline-block align-middle"></span>
          <span className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">Otras Actividades</span>
          <span className="h-px w-24 bg-gray-200 inline-block align-middle"></span>
        </div>

        {/* Actividades Secundarias: Más Chicas */}
        <div className="grid md:grid-cols-3 gap-8">
          {secondaryActivities.map((activity, index) => (
            <div 
              key={index} 
              className="flex flex-col rounded-2xl bg-white border border-gray-100 overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.08)] transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70"></div>
                <h3 className="absolute bottom-4 left-5 right-5 text-lg font-bold text-white leading-tight">
                  {activity.title}
                </h3>
              </div>
              <div className="p-6 flex-grow">
                <p className="text-gray-500 leading-relaxed text-sm">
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
