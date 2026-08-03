import { Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contacto" className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          <div>
            <div className="flex items-center mb-6">
              <img src="/images/perfil.jpg" alt="Logo Club Lechero" className="h-10 w-10 rounded-full object-cover shadow-sm border border-gray-100" />
              <span className="ml-3 text-2xl font-bold text-gray-800 tracking-tight">Club Lechero</span>
            </div>
            <p className="text-gray-500 mb-6 max-w-sm">
              Llevando nutrición, amor y esperanza a los merenderos infantiles. Cada aporte hace la diferencia.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/clublechero?igsh=czBwYXY4dWpqMmV5" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#E1306C] hover:text-white transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://www.facebook.com/ClubLecheroSanRafael" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://wa.me/5492604279601" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#25D366] hover:text-white transition-all" title="WhatsApp">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.001 11.8 1.001c-5.41 0-9.821 4.37-9.825 9.8.001 1.778.475 3.51 1.376 5.061L2.4 21.5l5.834-1.514zM16.14 14.12c-.228-.113-1.348-.665-1.557-.741-.21-.077-.362-.113-.515.114-.153.227-.593.74-.727.892-.134.153-.268.172-.497.058-.228-.113-.965-.356-1.839-1.135-.68-.606-1.138-1.355-1.272-1.582-.133-.227-.014-.35.1-.462.102-.1.228-.266.342-.399.114-.133.153-.228.228-.38.077-.152.038-.285-.019-.399-.057-.113-.515-1.24-.706-1.7-.186-.447-.373-.387-.515-.394-.134-.006-.287-.008-.44-.008-.153 0-.402.058-.613.285-.21.228-.803.784-.803 1.91 0 1.127.821 2.215.936 2.367.114.152 1.616 2.468 3.915 3.458.547.235.974.376 1.307.481.55.175 1.05.15 1.446.09.44-.066 1.348-.55 1.538-1.082.19-.533.19-.99.134-1.083-.058-.093-.21-.15-.438-.264z"/>
                </svg>
              </a>
              <a href="mailto:contacto@clublechero.org" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#EA4335] hover:text-white transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Secciones</h4>
            <ul className="space-y-3">
              <li><a href="#inicio" className="text-gray-500 hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="text-gray-500 hover:text-primary transition-colors">Quiénes Somos</a></li>
              <li><a href="#impacto" className="text-gray-500 hover:text-primary transition-colors">Nuestro Impacto</a></li>
              <li><a href="#ayudar" className="text-gray-500 hover:text-primary transition-colors">Cómo Ayudar</a></li>
              <li><a href="#sumate" className="text-gray-500 hover:text-primary transition-colors">Hacete Socio</a></li>
              <li><a href="#faq" className="text-gray-500 hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Contacto</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start text-gray-500">
                <Mail className="w-5 h-5 text-primary mr-3 mt-0.5" />
                <a href="mailto:contacto@clublechero.org" className="hover:text-[#EA4335] transition-colors">
                  contacto@clublechero.org
                </a>
              </li>
            </ul>
            
            <a 
              href="https://wa.me/5492604279601" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-5 py-3 mb-6 rounded-xl text-white bg-[#25D366] hover:bg-[#20ba5a] font-semibold transition-all shadow-sm hover:shadow-md gap-2 text-center"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.001 11.8 1.001c-5.41 0-9.821 4.37-9.825 9.8.001 1.778.475 3.51 1.376 5.061L2.4 21.5l5.834-1.514zM16.14 14.12c-.228-.113-1.348-.665-1.557-.741-.21-.077-.362-.113-.515.114-.153.227-.593.74-.727.892-.134.153-.268.172-.497.058-.228-.113-.965-.356-1.839-1.135-.68-.606-1.138-1.355-1.272-1.582-.133-.227-.014-.35.1-.462.102-.1.228-.266.342-.399.114-.133.153-.228.228-.38.077-.152.038-.285-.019-.399-.057-.113-.515-1.24-.706-1.7-.186-.447-.373-.387-.515-.394-.134-.006-.287-.008-.44-.008-.153 0-.402.058-.613.285-.21.228-.803.784-.803 1.91 0 1.127.821 2.215.936 2.367.114.152 1.616 2.468 3.915 3.458.547.235.974.376 1.307.481.55.175 1.05.15 1.446.09.44-.066 1.348-.55 1.538-1.082.19-.533.19-.99.134-1.083-.058-.093-.21-.15-.438-.264z"/>
              </svg>
              Escribinos por WhatsApp
            </a>

            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
              <p className="text-sm text-primary font-medium text-center">
                ¡Gracias por ser parte de este hermoso proyecto!
              </p>
            </div>
          </div>
          
        </div>
        
        {/* Newsletter Section */}
        <div className="border-t border-gray-100 pt-8 pb-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-md text-center lg:text-left">
            <h4 className="text-lg font-bold text-gray-900 mb-1">Suscribite a nuestro Newsletter</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Recibí informes trimestrales y fotos de nuestro impacto en los merenderos de San Rafael.
            </p>
          </div>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert("¡Gracias por suscribirte a nuestro boletín informativo! Pronto te enviaremos nuestras novedades.");
              (e.target as HTMLFormElement).reset();
            }} 
            className="w-full max-w-md flex flex-col sm:flex-row gap-3"
          >
            <input 
              type="email" 
              required
              placeholder="tu@email.com" 
              className="flex-grow px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm transition-all bg-gray-50 focus:bg-white"
            />
            <button 
              type="submit"
              className="px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors text-sm shadow-sm"
            >
              Suscribirme
            </button>
          </form>
        </div>

        <div className="pt-8 border-t border-gray-100 flex justify-center items-center text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Asociación Civil Club Lechero. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
