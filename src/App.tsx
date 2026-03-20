import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Snowflake, 
  Wind, 
  Droplets, 
  VolumeX, 
  Zap, 
  CheckCircle2, 
  MessageSquare, 
  Phone, 
  Calendar,
  X,
  ArrowRight,
  ShieldCheck,
  Clock,
  Home
} from 'lucide-react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <Snowflake className="text-primary w-8 h-8" />
          <span className="font-display font-bold text-xl text-gray-900 tracking-tight">EGLS <span className="text-primary">Solutions</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#problemas" className="hover:text-primary transition-colors">Problemas</a>
          <a href="#nosotros" className="hover:text-primary transition-colors">Nosotros</a>
          <a href="#proceso" className="hover:text-primary transition-colors">Proceso</a>
          <a href="https://wa.me/521234567890" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-green-600 font-bold">
            <MessageSquare size={18} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const countryCodes = [
  { code: '+52', name: 'México', flag: '🇲🇽' },
  { code: '+1', name: 'USA', flag: '🇺🇸' },
  { code: '+57', name: 'Colombia', flag: '🇨🇴' },
  { code: '+54', name: 'Argentina', flag: '🇦🇷' },
  { code: '+56', name: 'Chile', flag: '🇨🇱' },
  { code: '+51', name: 'Perú', flag: '🇵🇪' },
  { code: '+593', name: 'Ecuador', flag: '🇪🇨' },
  { code: '+502', name: 'Guatemala', flag: '🇬🇹' },
  { code: '+506', name: 'Costa Rica', flag: '🇨🇷' },
  { code: '+507', name: 'Panamá', flag: '🇵🇦' },
  { code: '+1', name: 'Canadá', flag: '🇨🇦' },
  { code: '+34', name: 'España', flag: '🇪🇸' },
  { code: '+44', name: 'Reino Unido', flag: '🇬🇧' },
  { code: '+33', name: 'Francia', flag: '🇫🇷' },
  { code: '+49', name: 'Alemania', flag: '🇩🇪' },
  { code: '+39', name: 'Italia', flag: '🇮🇹' },
];

const ThankYouPage = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = 'https://wa.me/5212296498843';
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center p-4 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">¡Gracias por tu confianza!</h2>
        <p className="text-gray-600 mb-8">Estamos procesando tu solicitud. En unos segundos serás redirigido a WhatsApp para hablar con un técnico.</p>
        <div className="flex items-center justify-center gap-2 text-primary font-bold">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
        </div>
      </motion.div>
    </div>
  );
};

const WhatsAppModal = ({ isOpen, onClose, utmParams, onSuccess }: { 
  isOpen: boolean; 
  onClose: () => void; 
  utmParams: any;
  onSuccess: () => void;
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+52');
  const [problem, setProblem] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const fullPhone = `${countryCode}${phone}`;
    const formData = {
      name,
      phone: fullPhone,
      problem,
      ...utmParams,
      url_origin: window.location.href,
      timestamp: new Date().toISOString(),
    };

    try {
      await fetch('https://hook.us2.make.com/9xs9vs1mes6v977k5iyqa4ehxl8qcb32', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch (error) {
      console.error('Webhook error:', error);
    }

    setIsSubmitting(false);
    onSuccess();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            <div className="p-6 sm:p-8">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-display font-bold text-gray-900 leading-tight">
                  ¡Hola! Cuéntanos qué necesitas para asignarte un técnico:
                </h3>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={24} className="text-gray-400" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre Completo</label>
                  <input 
                    required
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="Escribe tu nombre"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Número de WhatsApp</label>
                  <div className="flex gap-2">
                    <select 
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-32 px-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white text-sm"
                    >
                      {countryCodes.map((c, idx) => (
                        <option key={`${c.code}-${idx}`} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <input 
                      required
                      type="tel" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      placeholder="Ej. 55 1234 5678"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">¿Qué problema tiene tu aire?</label>
                  <div className="space-y-3">
                    {[
                      "Hace mucho ruido",
                      "No enfría nada",
                      "Tira agua / Gotea",
                      "Huele mal o necesita limpieza"
                    ].map((option) => (
                      <label key={option} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-blue-50 cursor-pointer transition-colors">
                        <input 
                          type="radio" 
                          name="problem" 
                          value={option}
                          onChange={(e) => setProblem(e.target.value)}
                          className="w-5 h-5 text-primary focus:ring-primary"
                          required
                        />
                        <span className="text-gray-700 font-medium">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-green-200 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <MessageSquare size={20} />
                      ENVIAR A WHATSAPP
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Hero = ({ onOpenModal }: { onOpenModal: () => void }) => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div 
      className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url("https://aprende.com/wp-content/uploads/2021/12/como-reparar-aires-acondicionados-1.jpg")' }}
    />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-primary uppercase bg-blue-50 rounded-full">
          Servicio Técnico Profesional
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 mb-6 leading-[1.1]">
          ¿Tu aire acondicionado <br /> <span className="text-primary">no te deja descansar?</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
          Recupera la frescura y el silencio de tu hogar hoy mismo. En EGLS Solutions reparamos ruidos, malos olores y fugas de agua con estándares profesionales.
        </p>
        
        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={onOpenModal}
            className="group relative inline-flex items-center justify-center px-8 py-5 font-bold text-white transition-all duration-200 bg-primary font-display rounded-2xl hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-xl shadow-blue-200 active:scale-95"
          >
            <Snowflake className="mr-2 group-hover:rotate-180 transition-transform duration-500" />
            ❄️ AGENDAR MI REVISIÓN TÉCNICA
          </button>
          <p className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <MessageSquare size={16} className="text-green-500" />
            Respuesta rápida por WhatsApp
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

const PainPoints = () => (
  <section id="problemas" className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">No sufras por un clima que no funciona.</h2>
        <p className="text-lg text-gray-600">Sabemos lo frustrante que es llegar a casa y encontrarte con:</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: VolumeX, title: "Ruido insoportable", desc: "Ese sonido que no te deja dormir por las noches." },
          { icon: Wind, title: "Mal olor", desc: "Aire sucio al encender el equipo que afecta tu salud." },
          { icon: Droplets, title: "Goteras constantes", desc: "Fugas que dañan tus paredes, muebles y pisos." },
          { icon: Zap, title: "Recibo de luz alto", desc: "Tu equipo ya no es eficiente y consume energía de más." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
              <item.icon className="text-red-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">❌ {item.title}</h3>
            <p className="text-gray-600 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <p className="text-2xl font-display font-bold text-gray-900 italic">
          "Tú mereces un hogar fresco, no un dolor de cabeza."
        </p>
      </div>
    </div>
  </section>
);

const Authority = () => (
  <section id="nosotros" className="py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Soluciones Técnicas con Calidad Garantizada.</h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            En EGLS Solutions no improvisamos. Utilizamos herramientas de precisión y refacciones de la más alta calidad para asegurar que tu equipo quede como nuevo y funcione con el máximo rendimiento.
          </p>
          
          <div className="space-y-6">
            {[
              { icon: ShieldCheck, title: "Limpieza Total", desc: "Trabajamos con orden para no ensuciar tu casa." },
              { icon: CheckCircle2, title: "Diagnóstico Honesto", desc: "Te decimos exactamente qué falla sin cobros sorpresa." },
              { icon: Zap, title: "Eficiencia Energética", desc: "Optimizamos tu equipo para que consuma menos luz." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <item.icon className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop" 
              alt="Técnico trabajando profesionalmente" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden sm:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                <ShieldCheck className="text-green-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Garantía de Servicio</p>
                <p className="text-xs text-gray-500">100% Satisfacción</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Brands = () => {
  const brands = [
    { name: "Carrier", logo: "https://images.carriercms.com/image/upload/h_150,q_100,f_auto/v1573562016/common/logos/carrier-corp-logo.png" },
    { name: "York", logo: "https://dhgf5mcbrms62.cloudfront.net/120814764/header-fcHJMd/CUWM2kn-600x600.webp" },
    { name: "Mirage", logo: "https://mirage.mx/wp-content/uploads/job-manager-uploads/company_logo/2020/10/Mirage-Logo.png" },
    { name: "Trane", logo: "https://trane-mexico.com/img/logo-trane.svg" },
    { name: "Honeywell", logo: "https://www.honeywell.com/content/dam/honeywellbt/en/images/logos/HON%20logo_200x37%202.png" },
    { name: "Samsung", logo: "https://static.vecteezy.com/system/resources/previews/014/018/566/non_2x/samsung-logo-on-transparent-background-free-vector.jpg" },
    { name: "Emerson", logo: "https://mma.prnewswire.com/media/2316737/Emerson_Logo_1.jpg?p=twitter" },
    { name: "Copeland", logo: "https://cdn.cookielaw.org/logos/c4981cf5-edee-4b74-8842-608d0ceffa0b/0190e511-7dd5-7067-81e6-ed1a0a982cc2/6cd867d2-73ec-4fba-acaf-4829c37f698a/Copeland_Large_Logo_RGB_Blue.png" }
  ];
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-display font-bold text-gray-900">Trabajamos con todas las marcas líderes</h3>
          <p className="text-gray-500 mt-2">Expertos en mantenimiento y reparación multimarca</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center">
          {brands.map((brand) => (
            <div key={brand.name} className="w-full max-w-[160px] flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100 hover:scale-110">
              <img 
                src={brand.logo} 
                alt={`Logo de ${brand.name}`} 
                className="max-h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => (
  <section id="proceso" className="py-20 bg-blue-900 text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -ml-32 -mb-32" />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">Tu clima perfecto en 3 simples pasos:</h2>
      
      <div className="grid md:grid-cols-3 gap-12">
        {[
          { step: "01", icon: MessageSquare, title: "Contáctanos", desc: "Haz clic en el botón y dinos qué falla tiene tu equipo." },
          { step: "02", icon: Calendar, title: "Visita Técnica", desc: "Agendamos una revisión en el horario que prefieras." },
          { step: "03", icon: Home, title: "Disfruta el confort", desc: "Reparamos el problema y tú vuelves a disfrutar de la frescura en silencio." }
        ].map((item, i) => (
          <div key={i} className="relative text-center">
            <div className="text-8xl font-display font-black text-white/10 absolute -top-10 left-1/2 -translate-x-1/2 select-none">
              {item.step}
            </div>
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg">
              <item.icon size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 relative z-10">{item.title}</h3>
            <p className="text-blue-100 leading-relaxed relative z-10">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Success = () => (
  <section className="py-24 bg-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-blue-50 p-12 md:p-20 rounded-[3rem] border border-blue-100"
      >
        <Wind className="w-16 h-16 text-primary mx-auto mb-8 animate-pulse" />
        <p className="text-2xl md:text-3xl font-display font-medium text-gray-800 leading-relaxed italic">
          "Imagina entrar a tu habitación y sentir esa brisa fresca, pura y silenciosa. Sin toallas en el piso para las goteras, sin ruidos molestos. Solo tú, tu familia y el clima ideal."
        </p>
      </motion.div>
    </div>
  </section>
);

const Footer = ({ onOpenModal }: { onOpenModal: () => void }) => (
  <footer className="bg-gray-900 text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">¡No esperes a que tu equipo se queme!</h2>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Un mantenimiento a tiempo te ahorra miles de pesos en reparaciones mayores o equipos nuevos.
        </p>
        <button 
          onClick={onOpenModal}
          className="bg-accent hover:bg-yellow-600 text-gray-900 font-bold px-10 py-5 rounded-2xl flex items-center gap-2 mx-auto transition-all active:scale-95 shadow-xl shadow-yellow-900/20"
        >
          <Calendar size={24} />
          📅 AGENDAR SERVICIO AHORA
        </button>
      </div>
      
      <div className="grid md:grid-cols-3 gap-12 border-t border-white/10 pt-16 pb-12">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Snowflake className="text-primary w-8 h-8" />
            <span className="font-display font-bold text-xl tracking-tight">EGLS <span className="text-primary">Solutions</span></span>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Expertos en climatización residencial y comercial. Calidad, honestidad y rapidez en cada servicio.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-lg">Contacto</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-primary" />
              +52 123 456 7890
            </li>
            <li className="flex items-center gap-3">
              <MessageSquare size={18} className="text-green-500" />
              WhatsApp: Respuesta Inmediata
            </li>
            <li className="flex items-center gap-3">
              <Clock size={18} className="text-primary" />
              Lun - Sáb: 8:00 AM - 6:00 PM
            </li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-lg">Nuestros Servicios</h4>
          <ul className="space-y-4 text-gray-400">
            <li>Mantenimiento Preventivo</li>
            <li>Reparación de Fugas</li>
            <li>Carga de Gas Refrigerante</li>
            <li>Instalación de Equipos</li>
          </ul>
        </div>
      </div>
      
      <div className="text-center text-gray-500 text-sm border-t border-white/5 pt-8">
        © {new Date().getFullYear()} EGLS Solutions. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

const FloatingWhatsApp = ({ onOpenModal }: { onOpenModal: () => void }) => (
  <button 
    onClick={onOpenModal}
    className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 group"
  >
    <MessageSquare size={28} />
    <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold whitespace-nowrap">
      ¿Necesitas ayuda?
    </span>
  </button>
);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isThankYou, setIsThankYou] = useState(false);
  const [utmParams, setUtmParams] = useState({
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: ''
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setUtmParams({
      utm_source: urlParams.get('utm_source') || '',
      utm_medium: urlParams.get('utm_medium') || '',
      utm_campaign: urlParams.get('utm_campaign') || '',
      utm_term: urlParams.get('utm_term') || '',
      utm_content: urlParams.get('utm_content') || ''
    });
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <PainPoints />
        <Authority />
        <Brands />
        <Process />
        <Success />
      </main>
      
      <Footer onOpenModal={() => setIsModalOpen(true)} />
      
      <WhatsAppModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        utmParams={utmParams}
        onSuccess={() => {
          setIsModalOpen(false);
          setIsThankYou(true);
        }}
      />
      
      {isThankYou && <ThankYouPage />}
      
      <FloatingWhatsApp onOpenModal={() => setIsModalOpen(true)} />
    </div>
  );
}
