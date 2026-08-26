import { useState } from 'react';
import { CreditCard, Building, HeartHandshake, X, AlertTriangle } from 'lucide-react';

// Enlace de suscripción creado en el panel de Mercado Pago. Reemplazar con el enlace de producción real de la ONG.
const MERCADO_PAGO_SUBSCRIBE_URL = "https://mpago.la/32Wc8cE";

const Collaborate = () => {
  const [showMpAlert, setShowMpAlert] = useState(false);
  const [fullname, setFullname] = useState('');
  const [dni, setDni] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [confirmPayment, setConfirmPayment] = useState(false);

  const handleMpClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (MERCADO_PAGO_SUBSCRIBE_URL.includes("your-plan-id")) {
      e.preventDefault();
      setShowMpAlert(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!confirmPayment) {
      alert("Por favor, confirma que ya realizaste la transferencia o suscripción antes de continuar.");
      return;
    }

    const message = `¡Hola! Quiero registrarme como Socio del Club Lechero. Ya realicé la transferencia/suscripción de $10.000 y adjunto aquí el comprobante.

Mis datos son:
- *Nombre y Apellido:* ${fullname}
- *DNI:* ${dni}
- *Teléfono:* ${phone}
- *Domicilio:* ${address}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5492604279601?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    // Reset form fields
    setFullname('');
    setDni('');
    setPhone('');
    setAddress('');
    setConfirmPayment(false);
  };

  return (
    <section id="sumate" className="pt-12 pb-24 bg-gray-50/50">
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
            
            <div className="mb-6">
              <div className="py-4 px-6 rounded-2xl text-center border-2 border-primary bg-primary/5 text-primary">
                <span className="block text-xs font-semibold uppercase tracking-wider text-primary/70 mb-1">Cuota Mensual Única</span>
                <span className="text-3xl font-extrabold">$10.000</span>
                <span className="text-sm font-medium text-primary/80"> / mes</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary to-primary-light p-6 rounded-2xl text-white mb-8">
              <h4 className="font-semibold text-lg mb-2 flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Suscripción Mensual
              </h4>
              <p className="text-white/90 text-sm mb-4">
                Podés adherir tu tarjeta de crédito o débito a través de Mercado Pago de forma 100% segura.
              </p>
              <a 
                href={MERCADO_PAGO_SUBSCRIBE_URL}
                onClick={handleMpClick}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-primary text-center font-bold py-3 px-4 rounded-xl hover:bg-gray-50 transition-all shadow-sm"
              >
                Suscribirme por Mercado Pago
              </a>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
              <h4 className="font-semibold text-gray-900 text-lg mb-3 flex items-center">
                <Building className="w-5 h-5 mr-2 text-primary" />
                Transferencia Bancaria
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-medium">Alias:</span> clublechero.as</p>
                <p><span className="font-medium">Banco:</span> Banco de la Nación Argentina</p>
                <p><span className="font-medium">Titular:</span> Club Lechero San Rafael - Asociación Civil</p>
                <p><span className="font-medium">CUIT:</span> 30-71613910-3</p>
                <p><span className="font-medium">CBU:</span> 0110485540048535150612</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tus Datos</h3>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="fullname" className="block text-sm font-medium text-gray-700 mb-1">Nombre y Apellido</label>
                <input
                  type="text"
                  id="fullname"
                  required
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Ej: Juan Pérez"
                />
              </div>

              <div>
                <label htmlFor="dni" className="block text-sm font-medium text-gray-700 mb-1">DNI</label>
                <input
                  type="text"
                  id="dni"
                  required
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Ej: 12.345.678"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Número de teléfono</label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Ej: 260 427-9601"
                />
              </div>
              
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Domicilio</label>
                <input
                  type="text"
                  id="address"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Ej: Av. Mitre 123, San Rafael"
                />
              </div>

              <div className="flex items-start mt-4">
                <div className="flex items-center h-5">
                  <input
                    id="confirmPayment"
                    type="checkbox"
                    checked={confirmPayment}
                    onChange={(e) => setConfirmPayment(e.target.checked)}
                    required
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary/20 focus:border-primary accent-primary cursor-pointer"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="confirmPayment" className="font-semibold text-gray-700 leading-tight block cursor-pointer select-none">
                    Confirmo que ya realicé la transferencia/suscripción de $10.000 y me comprometo a enviar el comprobante en el chat de WhatsApp que se abrirá a continuación.
                  </label>
                </div>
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

      {showMpAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative border border-gray-100 animate-in scale-in duration-200">
            <button 
              onClick={() => setShowMpAlert(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 mb-6">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Enlace en modo Demostración</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-normal">
                Para que las suscripciones funcionen, debés ingresar a tu panel de **Mercado Pago**, crear un plan de suscripción de **$10.000 mensual** y reemplazar el enlace placeholder en el archivo:
                <br />
                <code className="block mt-3 p-2 bg-gray-50 rounded-lg text-primary text-xs font-mono break-all select-all">
                  src/components/Collaborate.tsx (línea 5)
                </code>
              </p>
              <button 
                onClick={() => setShowMpAlert(false)}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Collaborate;
