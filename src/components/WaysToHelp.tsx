import { Heart, Users, Gift } from 'lucide-react';

const WaysToHelp = () => {
  return (
    <section id="ayudar" className="pt-24 pb-12 bg-gray-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider block mb-3">Cómo Colaborar</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Sumate a transformar realidades</h2>
          <p className="text-lg text-gray-600">
            Existen diferentes formas de apoyar la labor del Club Lechero en San Rafael. Encontrá la que mejor se adapte a vos.
          </p>
        </div>

        {/* Ways to Help Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Option 1: Socio */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-[0_12px_30px_-6px_rgba(59,130,246,0.1)] transition-all duration-300 transform hover:-translate-y-1">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-primary mb-6">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Socio Adherente</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Aportá una cuota mensual recurrente de forma segura a través de Mercado Pago o por transferencia bancaria directa (CBU / Alias).
              </p>
            </div>
            <a 
              href="#sumate"
              className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-white bg-primary hover:bg-primary-dark font-semibold transition-all text-center text-sm shadow-md hover:shadow-lg"
            >
              Donar Dinero
            </a>
          </div>

          {/* Option 2: Voluntariado */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-[0_12px_30px_-6px_rgba(59,130,246,0.1)] transition-all duration-300 transform hover:-translate-y-1">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-primary mb-6">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sumate como Voluntario</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                ¿Querés donar tu tiempo? Podés participar activamente en nuestras colectas públicas, ayudar en la clasificación de donaciones de ropa o sumarte a la logística de distribución.
              </p>
            </div>
            <a 
              href="https://wa.me/5492604279601?text=Hola!%20Quiero%20sumarme%20como%20voluntario%20para%20ayudar%20personalmente%20en%20las%20actividades%20del%20Club%20Lechero."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-white bg-primary hover:bg-primary-dark font-semibold transition-all text-center text-sm shadow-md hover:shadow-lg"
            >
              Postularme
            </a>
          </div>

          {/* Option 3: Donación Material */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-[0_12px_30px_-6px_rgba(59,130,246,0.1)] transition-all duration-300 transform hover:-translate-y-1">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 mb-6">
                <Gift className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Donaciones Materiales</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Recibimos alimentos no perecederos (leche larga vida, leche en polvo, azúcar, cocoa), ropa de abrigo, calzado infantil en buen estado y útiles escolares para armar mochilas.
              </p>
            </div>
            <a 
              href="https://wa.me/5492604279601?text=Hola!%20Tengo%20donaciones%20materiales%20para%20acercar%20al%20Club%20Lechero.%20Me%20dirían%20dónde%20entregarlas?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 hover:border-purple-300 font-semibold transition-all text-center text-sm"
            >
              Coordinar Entrega
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default WaysToHelp;
