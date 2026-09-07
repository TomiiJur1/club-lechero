import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const Faq = () => {
  const faqs = [
    {
      question: '¿A qué merenderos ayuda el Club Lechero?',
      answer: (
        <div className="space-y-3">
          <p>
            Apoyamos a instituciones, merenderos y comedores en San Rafael, Mendoza, que no cuentan con ayuda del Estado, enfocándonos en llegar adonde el municipio no llega.
          </p>
          <p>Algunas de estas instituciones que asistimos regularmente son:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Hogar Divina Providencia:</strong> hogar de abuelas y personas con discapacidad.</li>
            <li><strong>Residencia Rosa Giovanetti:</strong> que alberga a estudiantes de todo el país.</li>
            <li><strong>Asilo Las Mercedes.</strong></li>
            <li><strong>Merendero de Fabiola (Las Cañaditas):</strong> que asiste a niños de Salto de las Rosas.</li>
            <li>Entre otros diversos merenderos y comedores barriales.</li>
          </ul>
        </div>
      ),
    },
    {
      question: '¿Cómo puedo hacer donaciones materiales?',
      answer: 'Recibimos principalmente leche. También aceptamos alimentos no perecederos (azúcar, harinas, etc), ropa de abrigo, calzado escolar e insumos escolares. Escribinos a nuestro WhatsApp para coordinar el punto de entrega más cercano en San Rafael.',
    },
    {
      question: '¿Qué es y cómo funciona la suscripción de Mercado Pago?',
      answer: 'Es una forma segura de adherir un pago mensual fijo a tu tarjeta. Podés desasociarte o cambiar el monto en cualquier momento directamente desde tu panel de Mercado Pago, o avisándonos para darlo de baja administrativamente.',
    },
    {
      question: '¿Cómo puedo sumarme como voluntario activo?',
      answer: '¡Es muy simple! Podes participar en las colectas de supermercados, clasificación de ropa, o distribución logística. Unite como Socio para que te agreguemos al grupo de voluntarios.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="pt-5 pb-24 bg-gray-50/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <HelpCircle className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Preguntas Frecuentes</h2>
          <p className="text-lg text-gray-600">
            Despejá tus dudas sobre cómo colaborar, el destino de las donaciones y el voluntariado.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center gap-4 hover:bg-gray-50/50 transition-colors focus:outline-none"
                >
                  <span className="text-lg font-bold text-gray-900 leading-tight">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] border-t border-gray-100' : 'max-h-0'}`}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="px-8 py-6 text-gray-600 leading-relaxed text-base font-normal">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Faq;
