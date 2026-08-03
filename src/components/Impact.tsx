import { Truck, Home, ShieldCheck } from 'lucide-react';

const Impact = () => {
  const features = [
    {
      title: 'Distribución de Leche',
      description: 'Llevamos litros de leche semanales a diferentes merenderos, asegurando una fuente vital de calcio y nutrientes para el desarrollo infantil.',
      icon: Truck,
    },
    {
      title: 'Apoyo a Merenderos',
      description: 'Trabajamos mano a mano con los referentes de cada comedor, fortaleciendo sus capacidades y brindando insumos esenciales continuos.',
      icon: Home,
    },
    {
      title: 'Transparencia e Impacto',
      description: 'Garantizamos que cada aporte llegue a destino. Publicamos reportes de entregas para que sepas exactamente dónde está tu ayuda.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="impacto" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestro Impacto</h2>
          <p className="text-lg text-gray-600">
            Con tu ayuda, transformamos la realidad de cientos de niños, construyendo puentes entre quienes desean ayudar y quienes más lo necesitan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl bg-white border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(59,130,246,0.15)] transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
