import { Heart, ShieldCheck, Handshake } from 'lucide-react';

const About = () => {
  return (
    <section id="nosotros" className="pt-24 pb-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Narrative */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-semibold text-primary bg-primary-light/20 rounded-full">
              <span>Quiénes Somos</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-6">
              Nacimos para unir voluntades y alimentar futuros
            </h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-normal">
              <p>
                <strong>Asociación Civil Club Lechero</strong> es una organización sin fines de lucro nacida en San Rafael, Mendoza. Nuestro propósito inicial fue claro y urgente: asegurar que ningún niño asista a su merendero con la panza vacía.
              </p>
              <p>
                Con el paso del tiempo, entendimos que la desnutrición y la falta de oportunidades no se combaten solo con leche larga vida. Por eso, expandimos nuestras actividades para recolectar ropa de abrigo, calzado, útiles escolares y colaborar en el desarrollo estructural de los merenderos que acompañamos día a día.
              </p>
              <p>
                No dependemos de banderas políticas ni religiosas. Nos movemos gracias a la confianza y la solidaridad de personas individuales, comercios y empresas que eligen ser parte activa de la transformación de nuestra comunidad.
              </p>
            </div>


          </div>

          {/* Right Column - Cards of Values */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100/80 shadow-sm flex items-start gap-5 hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.04)] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-red-500 shrink-0">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Amor en Acción</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Creemos que la empatía se demuestra haciendo. Cada litro entregado es una muestra de cariño colectivo hacia quienes más lo necesitan.
                </p>
              </div>
            </div>

            <div className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100/80 shadow-sm flex items-start gap-5 hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.04)] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-500 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Transparencia Total</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Hacemos público cada recurso que entra y mostramos con absoluta claridad su destino y su impacto en cada comedor de la región.
                </p>
              </div>
            </div>

            <div className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100/80 shadow-sm flex items-start gap-5 hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.04)] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-primary shrink-0">
                <Handshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Compromiso Comunitario</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  No hacemos acciones aisladas; establecemos vínculos sostenidos en el tiempo con los merenderos para darles previsibilidad y contención real.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
