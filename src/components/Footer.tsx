import { Mail, Milk } from 'lucide-react';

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
              <a href="https://www.instagram.com/clublechero?igsh=czBwYXY4dWpqMmV5" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://www.facebook.com/ClubLecheroSanRafael" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="mailto:contacto@clublechero.org" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Secciones</h4>
            <ul className="space-y-3">
              <li><a href="#inicio" className="text-gray-500 hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#impacto" className="text-gray-500 hover:text-primary transition-colors">Nuestro Impacto</a></li>
              <li><a href="#sumate" className="text-gray-500 hover:text-primary transition-colors">Hacete Socio</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-500">
                <Mail className="w-5 h-5 text-primary mr-3 mt-0.5" />
                <span>contacto@clublechero.org</span>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
              <p className="text-sm text-primary font-medium text-center">
                ¡Gracias por ser parte de este hermoso proyecto!
              </p>
            </div>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Asociación Civil Club Lechero. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
