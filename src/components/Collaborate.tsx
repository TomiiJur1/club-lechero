import { useState } from 'react';
import { CreditCard, Building, HeartHandshake } from 'lucide-react';

const Collaborate = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [isCustom, setIsCustom] = useState(false);

  const amounts = [
    { value: 2000, label: '$2.000' },
    { value: 5000, label: '$5.000' },
    { value: 10000, label: '$10.000' },
  ];

  return (
    <section id="sumate" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hacete Socio</h2>
          <p className="text-lg text-gray-600">
            No necesitas crear una cuenta. Elegí cómo preferís colaborar y completá tus datos para que podamos agradecerte y mantenerte al tanto de nuestro impacto.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Donation Options */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <HeartHandshake className="w-6 h-6 mr-2 text-primary" />
              Opciones de colaboración
            </h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {amounts.map((amount) => (
                <button
                  key={amount.value}
                  onClick={() => { setSelectedAmount(amount.value); setIsCustom(false); }}
                  className={`py-3 px-4 rounded-xl text-lg font-medium transition-all duration-200 border-2 ${
                    selectedAmount === amount.value && !isCustom
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-100 text-gray-600 hover:border-primary/30 hover:bg-gray-50'
                  }`}
                >
                  {amount.label} / mes
                </button>
              ))}
              <button
                onClick={() => { setSelectedAmount(null); setIsCustom(true); }}
                className={`py-3 px-4 rounded-xl text-lg font-medium transition-all duration-200 border-2 ${
                  isCustom
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-100 text-gray-600 hover:border-primary/30 hover:bg-gray-50'
                }`}
              >
                Otro monto
              </button>
            </div>

            <div className="bg-gradient-to-r from-primary to-primary-light p-6 rounded-2xl text-white mb-8">
              <h4 className="font-semibold text-lg mb-2 flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Suscripción Mensual
              </h4>
              <p className="text-white/90 text-sm mb-4">
                Podés adherir tu tarjeta de crédito o débito a través de Mercado Pago de forma 100% segura.
              </p>
              <button className="w-full bg-white text-primary font-bold py-3 px-4 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                Suscribirme por Mercado Pago
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
              <h4 className="font-semibold text-gray-900 text-lg mb-3 flex items-center">
                <Building className="w-5 h-5 mr-2 text-primary" />
                Transferencia Bancaria
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-medium">Alias:</span> CLUB.LECHERO.ONG</p>
                <p><span className="font-medium">CBU:</span> 0000003100000000000000</p>
                <p><span className="font-medium">Titular:</span> Asociación Civil Club Lechero</p>
                <p><span className="font-medium">CUIT:</span> 30-71234567-8</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tus Datos</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Ej: Juan Pérez"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="juan@ejemplo.com"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Teléfono / WhatsApp</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="+54 9 11 1234-5678"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Avisanos sobre tu aporte (Opcional)</label>
                <textarea
                  id="message"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                  placeholder="Dejanos un mensaje o avisanos si realizaste una transferencia..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gray-900 text-white font-bold py-4 px-4 rounded-xl hover:bg-gray-800 transition-colors shadow-md mt-2"
              >
                Enviar mis datos
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collaborate;
