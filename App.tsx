
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Shield, 
  Search, 
  Fingerprint, 
  Eye, 
  MessageSquare, 
  Lock, 
  Smartphone, 
  Mail, 
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Bot,
  Send,
  Loader2,
  Quote
} from 'lucide-react';
import { getInvestigationAssessment } from './geminiService';
import { Service, Message } from './types';

const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Investigaciones Personales',
    description: 'Infidelidad, localización de personas, verificación de conductas y herencias.',
    icon: 'Search'
  },
  {
    id: '2',
    title: 'Investigaciones Empresariales',
    description: 'Fraudes internos, competencia desleal, auditorías de inventario y verificación de antecedentes.',
    icon: 'Shield'
  },
  {
    id: '3',
    title: 'Ciberinvestigación',
    description: 'Rastreo de perfiles falsos, estafas digitales, recuperación de datos y análisis de redes.',
    icon: 'Fingerprint'
  },
  {
    id: '4',
    title: 'Vigilancia y Seguimiento',
    description: 'Monitoreo físico discreto con evidencia fotográfica y videográfica de alta calidad.',
    icon: 'Eye'
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Marta G.",
    role: "Caso Familiar",
    content: "Gracias a la investigación patrimonial de Claridad, pude demostrar la ocultación de activos durante mi proceso de divorcio. La discreción fue absoluta y las pruebas fueron irrefutables.",
    tag: "Patrimonio"
  },
  {
    id: 2,
    name: "Director de Operaciones",
    role: "Auditoría Corporativa",
    content: "Detectaron un sistema de desvío de fondos en nuestra cadena logística en menos de 72 horas. Su informe permitió tomar medidas legales inmediatas sin alertar a los sospechosos.",
    tag: "Fraude"
  },
  {
    id: 3,
    name: "Carlos R.",
    role: "Estafa Digital",
    content: "Después de meses de angustia por una estafa online, el equipo de ciberinvestigación rastreó el origen de los ataques. Su capacidad técnica está a otro nivel. Muy recomendados.",
    tag: "Ciberseguridad"
  },
  {
    id: 4,
    name: "Anónimo",
    role: "Localización de Personas",
    content: "Buscaba a un familiar desaparecido hace años. En Claridad no solo lo encontraron, sino que gestionaron el primer contacto con una sensibilidad y profesionalismo admirables.",
    tag: "Búsqueda"
  }
];

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const Logo = ({ className = "h-12" }: { className?: string }) => (
  <img 
    src="logo.png" 
    alt="Claridad Investigaciones Privadas" 
    className={`${className} w-auto object-contain brightness-110`}
    onError={(e) => {
      const target = e.target as HTMLImageElement;
      target.style.display = 'none';
      const parent = target.parentElement;
      if (parent && !parent.querySelector('.fallback-text')) {
        const text = document.createElement('div');
        text.className = 'fallback-text flex flex-col items-start leading-none';
        text.innerHTML = `
          <div class="flex items-center">
            <span class="text-blue-500 text-2xl mr-2">🔍</span>
            <span class="text-white text-2xl font-bold tracking-tighter">CLARIDAD</span>
          </div>
          <div class="text-[8px] text-gray-400 tracking-[0.2em] mt-1 ml-8 uppercase font-bold">Investigaciones Privadas</div>
        `;
        parent.appendChild(text);
      }
    }}
  />
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={(e) => handleNavClick(e, 'inicio')}>
            <Logo className="h-14 md:h-16" />
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button onClick={(e) => handleNavClick(e, 'inicio')} className="text-gray-300 hover:text-white transition-colors font-medium">Inicio</button>
              <button onClick={(e) => handleNavClick(e, 'servicios')} className="text-gray-300 hover:text-white transition-colors font-medium">Servicios</button>
              <button onClick={(e) => handleNavClick(e, 'proceso')} className="text-gray-300 hover:text-white transition-colors font-medium">Proceso</button>
              <button onClick={(e) => handleNavClick(e, 'casos')} className="text-gray-300 hover:text-white transition-colors font-medium">Casos</button>
              <button onClick={(e) => handleNavClick(e, 'ia')} className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">Consultor IA</button>
              <a href="https://wa.me/541171331407" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-all font-bold shadow-lg shadow-blue-500/20">WhatsApp</a>
            </div>
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden glass border-t border-white/10 px-4 pt-2 pb-6 space-y-2 flex flex-col">
          <button onClick={(e) => handleNavClick(e, 'inicio')} className="text-left px-3 py-3 text-gray-300 hover:bg-white/5 rounded-lg">Inicio</button>
          <button onClick={(e) => handleNavClick(e, 'servicios')} className="text-left px-3 py-3 text-gray-300 hover:bg-white/5 rounded-lg">Servicios</button>
          <button onClick={(e) => handleNavClick(e, 'proceso')} className="text-left px-3 py-3 text-gray-300 hover:bg-white/5 rounded-lg">Proceso</button>
          <button onClick={(e) => handleNavClick(e, 'casos')} className="text-left px-3 py-3 text-gray-300 hover:bg-white/5 rounded-lg">Casos</button>
          <button onClick={(e) => handleNavClick(e, 'ia')} className="text-left px-3 py-3 text-blue-400 font-medium hover:bg-white/5 rounded-lg">Consultor IA</button>
          <a href="https://wa.me/541171331407" target="_blank" rel="noopener noreferrer" className="mx-3 my-2 bg-blue-600 text-white py-3 rounded-xl text-center font-bold">WhatsApp Directo</a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section id="inicio" className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden bg-black">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30 pointer-events-none">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[128px]"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-slate-900/20 rounded-full blur-[128px]"></div>
    </div>
    
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
      <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <Logo className="h-32 md:h-48 lg:h-56" />
      </div>

      <div className="inline-flex items-center px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8">
        <Lock className="w-4 h-4 mr-2" /> Confidencialidad 100% Garantizada
      </div>
      
      <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight max-w-4xl">
        Descubrimos la verdad allí donde <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
          otros no pueden llegar
        </span>
      </h1>
      
      <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10">
        Investigaciones privadas profesionales con absoluta discreción. Especialistas en casos complejos familiares, corporativos y digitales.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
        <a href="https://wa.me/541171331407" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-500/20 transition-all transform hover:-translate-y-1">
          Consulta Gratis por WhatsApp
        </a>
        <button 
          onClick={() => scrollToSection('servicios')} 
          className="w-full sm:w-auto px-10 py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold text-lg border border-white/10 transition-all"
        >
          Ver Servicios
        </button>
      </div>
    </div>
  </section>
);

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const IconMap: Record<string, any> = { Search, Shield, Fingerprint, Eye };
  const Icon = IconMap[service.icon];
  
  return (
    <div className="group p-8 rounded-2xl glass hover:border-blue-500/50 transition-all duration-300 bg-slate-900/30">
      <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-8 h-8 text-blue-500" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
      <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>
      <a href="https://wa.me/541171331407" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-blue-400 hover:text-blue-300 font-semibold group">
        Saber más <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((current + 1) % TESTIMONIALS.length);
  }, [current]);

  const prev = useCallback(() => {
    setCurrent((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, [current]);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="casos" className="py-24 bg-gradient-to-b from-black to-[#020617] overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Experiencias Reales</h2>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Casos de Éxito</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">La satisfacción de nuestros clientes y los resultados obtenidos son nuestra mejor carta de presentación.</p>
        </div>

        <div className="relative">
          <div className="relative h-[450px] md:h-[350px] flex items-center justify-center">
            {TESTIMONIALS.map((t, idx) => (
              <div 
                key={t.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out transform flex items-center justify-center ${
                  idx === current 
                  ? 'opacity-100 translate-x-0 scale-100' 
                  : 'opacity-0 translate-x-12 scale-95 pointer-events-none'
                }`}
              >
                <div className="max-w-3xl w-full p-8 md:p-12 rounded-3xl glass border border-blue-500/20 relative shadow-2xl">
                  <Quote className="absolute top-6 left-6 w-12 h-12 text-blue-500/20" />
                  <div className="relative z-10">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
                      {t.tag}
                    </div>
                    <p className="text-xl md:text-2xl text-gray-200 italic leading-relaxed mb-8">
                      "{t.content}"
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white font-bold text-lg">{t.name}</h4>
                        <p className="text-blue-400 text-sm">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center mt-12 gap-8">
            <button 
              onClick={prev}
              className="p-3 rounded-full border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${idx === current ? 'bg-blue-500 w-8' : 'bg-white/20'}`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="p-3 rounded-full border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const AIConsultant = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Bienvenido a Claridad. Soy tu asistente de evaluación preliminar. Por favor, descríbeme tu situación de manera general para poder orientarte sobre cómo podemos ayudarte.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const response = await getInvestigationAssessment(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Hubo un error al procesar tu consulta. Por favor, intenta de nuevo o contáctanos por WhatsApp." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <section id="ia" className="py-24 bg-[#020617] scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center text-blue-500 mb-4 font-bold tracking-widest uppercase text-sm">
            <Bot className="w-5 h-5 mr-2" /> Inteligencia Artificial
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Evaluador de Casos Online</h2>
          <p className="text-gray-400">Describe tu problema de forma anónima y recibe una orientación instantánea sobre la factibilidad de tu investigación.</p>
        </div>
        
        <div className="glass rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[600px] border border-blue-500/20">
          <div className="bg-blue-600/10 p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm font-semibold text-white">Asistente Virtual Claridad</span>
            </div>
            <Lock className="w-4 h-4 text-gray-400" />
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-4 ${
                  m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white/5 text-gray-300 border border-white/10 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4 flex items-center">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-500 mr-2" />
                  <span className="text-sm text-gray-400">Analizando evidencias...</span>
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-slate-900 border-t border-white/10">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Explica tu situación brevemente..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-xl transition-all"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessStep = ({ number, title, desc }: { number: string, title: string, desc: string }) => (
  <div className="flex items-start gap-4 mb-10">
    <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white font-bold text-xl flex items-center justify-center rounded-2xl shadow-lg shadow-blue-500/20">
      {number}
    </div>
    <div>
      <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
      <p className="text-gray-400 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const App = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <Hero />
      
      <section id="servicios" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Especialidades</h2>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Servicios de Investigación</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Equipados con tecnología de punta y años de experiencia en el campo operativo.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>
      
      <section id="proceso" className="py-24 relative overflow-hidden bg-gradient-to-b from-black to-[#020617] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Metodología</h2>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">Cómo Trabajamos</h2>
            
            <ProcessStep 
              number="01" 
              title="Contacto Anónimo" 
              desc="Primera evaluación sin compromiso. Toda la información compartida está protegida por secreto profesional." 
            />
            <ProcessStep 
              number="02" 
              title="Plan Estratégico" 
              desc="Diseñamos una táctica específica para tu caso, definiendo recursos técnicos y humanos necesarios." 
            />
            <ProcessStep 
              number="03" 
              title="Ejecución de Campo" 
              desc="Realizamos vigilancias, rastreos y recopilación de evidencias con rigor y discreción total." 
            />
            <ProcessStep 
              number="04" 
              title="Informe Final" 
              desc="Entrega de reporte documentado con pruebas válidas y asesoramiento sobre los siguientes pasos." 
            />
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1453723122523-c60a1fb158cd?auto=format&fit=crop&q=80&w=1000" 
                alt="Detective Investigation" 
                className="w-full h-auto object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl">
                <div className="flex items-center text-blue-400 mb-2">
                  <Shield className="w-5 h-5 mr-2" />
                  <span className="font-bold">Garantía de Resultados</span>
                </div>
                <p className="text-sm text-gray-300">Cada evidencia recolectada cumple con los más altos estándares éticos y de cadena de custodia.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <AIConsultant />

      <footer className="bg-black border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="cursor-pointer" onClick={() => scrollToSection('inicio')}>
              <div className="flex items-center mb-6">
                <Logo className="h-16 md:h-20" />
              </div>
              <p className="text-gray-400 leading-relaxed">
                Agencia líder en investigaciones privadas en Argentina y el exterior. Profesionalismo, discreción y la verdad como estandarte.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Contacto Directo</h4>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-400 hover:text-white transition-colors">
                  <Smartphone className="w-5 h-5 mr-3 text-blue-500" />
                  <a href="https://wa.me/541171331407" target="_blank" rel="noopener noreferrer">+54 11 7133 1407</a>
                </li>
                <li className="flex items-center text-gray-400 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 mr-3 text-blue-500" />
                  <a href="mailto:claridad365@gmail.com">claridad365@gmail.com</a>
                </li>
                <li className="flex items-center text-gray-400">
                  <MessageSquare className="w-5 h-5 mr-3 text-blue-500" />
                  Atención 24/7 para urgencias
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Jurisdicción</h4>
              <p className="text-gray-400 mb-4">Operamos en toda el Área Metropolitana de Buenos Aires y realizamos conisiones especiales en todo el país y el extranjero.</p>
              <div className="flex gap-4">
                <div className="px-3 py-1 bg-white/5 rounded border border-white/10 text-xs text-gray-400">CABA</div>
                <div className="px-3 py-1 bg-white/5 rounded border border-white/10 text-xs text-gray-400">GBA</div>
                <div className="px-3 py-1 bg-white/5 rounded border border-white/10 text-xs text-gray-400">Interior</div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>Claridad © 2026 · Investigaciones Privadas · Todos los derechos reservados.</p>
            <div className="flex gap-8">
              <button className="hover:text-gray-300">Aviso Legal</button>
              <button className="hover:text-gray-300">Confidencialidad</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
