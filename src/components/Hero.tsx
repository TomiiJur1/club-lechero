import { Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Background Image with Fallback & Overlay */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img 
          src="/images/hero-bg.jpg" 
          alt="Fondo Hero" 
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-white/85"></div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary-light/10 to-white -z-10"></div>
      
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-light/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-72 h-72 bg-blue-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary-light/20 rounded-full">
            <Heart className="w-4 h-4 mr-2" />
            <span>Alimentando esperanzas y sonrisas</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-tight mb-8">
            Cada litro de leche larga vida <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
              y cada ayuda llegan a quienes más lo necesitan 💙
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Llevamos nutrición y apoyo a merenderos sin subvención del estado para asegurar que los niños de bajos recursos tengan la energía necesaria para crecer, jugar y aprender.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <a 
              href="#sumate" 
              className="w-full sm:w-auto px-8 py-4 text-lg font-semibold rounded-full text-white bg-primary hover:bg-primary-dark shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              Unirme como Socio
            </a>
            <a 
              href="#impacto" 
              className="w-full sm:w-auto px-8 py-4 text-lg font-semibold rounded-full text-gray-700 bg-white border border-gray-200 hover:border-primary/50 hover:bg-gray-50 transition-all"
            >
              Nuestras Actividades
            </a>
          </div>
          
          <div className="mt-12 text-gray-600 text-sm md:text-base font-medium max-w-3xl mx-auto px-4 py-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm">
            <p>
              Respaldados por <span className="text-primary font-bold">11 años de trayectoria</span>, transformamos la generosidad de nuestros vecinos en ayuda directa. Continuamos nuestra labor ininterrumpida gracias a la confianza depositada en nuestra gestión.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
