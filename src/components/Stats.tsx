import { useState, useEffect, useRef } from 'react';
import { Milk, Users, Home, HeartHandshake } from 'lucide-react';

interface AnimatedNumberProps {
  value: string;
}

const AnimatedNumber = ({ value }: AnimatedNumberProps) => {
  const [displayValue, setDisplayValue] = useState('0');
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  const numericPart = value.replace(/[^\d]/g, '');
  const targetNumber = parseInt(numericPart, 10) || 0;
  const isFormatted = value.includes('.');
  const suffix = value.includes('+') ? '+' : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const duration = 2000;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easedProgress = progress * (2 - progress);
      const current = Math.floor(easedProgress * targetNumber);

      let formatted = current.toString();
      if (isFormatted) {
        formatted = current.toLocaleString('es-AR');
      }

      setDisplayValue(formatted + suffix);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, targetNumber, isFormatted, suffix, value]);

  return <span ref={elementRef}>{displayValue}</span>;
};

const Stats = () => {
  const stats = [
    {
      icon: <Milk className="w-8 h-8 group-hover:text-white transition-colors duration-300" />,
      value: '15.200+',
      label: 'Litros de Leche Larga Vida',
      description: 'Reunidos y distribuidos en San Rafael.',
    },
    {
      icon: <Users className="w-8 h-8 group-hover:text-white transition-colors duration-300" />,
      value: '450+',
      label: 'Niños Asistidos',
      description: 'Acompañados en su alimentación mensual.',
    },
    {
      icon: <Home className="w-8 h-8 group-hover:text-white transition-colors duration-300" />,
      value: '12',
      label: 'Merenderos y Comedores',
      description: 'Que reciben apoyo regular y constante.',
    },
    {
      icon: <HeartHandshake className="w-8 h-8 group-hover:text-white transition-colors duration-300" />,
      value: '35+',
      label: 'Voluntarios Activos',
      description: 'Que donan su tiempo para coordinar colectas.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50/50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-64 h-64 bg-primary-light/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-64 h-64 bg-blue-100/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_-6px_rgba(59,130,246,0.12)] transition-all duration-300 transform hover:-translate-y-1 text-center flex flex-col items-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary-light/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:rotate-3">
                {stat.icon}
              </div>
              <span className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tight block mb-2">
                <AnimatedNumber value={stat.value} />
              </span>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {stat.label}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
