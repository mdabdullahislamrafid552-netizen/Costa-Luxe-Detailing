import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Detallado Interior',
    location: 'Escazú'
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = `Hola, mi nombre es ${formData.name}. Me interesa el servicio de ${formData.service} en la zona de ${formData.location}. Mi teléfono es ${formData.phone}.`;
    const whatsappUrl = `https://wa.me/50688888888?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-20 pb-16 md:pt-24 md:pb-20 bg-dark-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Agenda tu Cita</h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
              Estamos listos para brindarte el mejor servicio de detallado automotriz a domicilio.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 md:gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/3 space-y-10"
          >
            <div>
              <h3 className="text-2xl font-serif text-white mb-6">Información de Contacto</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-dark-800 flex items-center justify-center text-gold-500 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Teléfono / WhatsApp</h4>
                    <p className="text-gray-400">+506 8888 8888</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-dark-800 flex items-center justify-center text-gold-500 shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Correo Electrónico</h4>
                    <p className="text-gray-400">info@costaluxe.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-dark-800 flex items-center justify-center text-gold-500 shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Horario de Atención</h4>
                    <p className="text-gray-400">Lunes a Sábado: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-white mb-6">Zonas de Cobertura</h3>
              <ul className="space-y-3">
                {['Escazú', 'Santa Ana', 'Pinares', 'Curridabat', 'Ciudad Colón', 'Belén'].map((zona, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-400">
                    <MapPin size={16} className="text-gold-500" />
                    <span>{zona}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-2/3"
          >
            <div className="bg-dark-800 p-6 sm:p-8 md:p-12 rounded-2xl border border-dark-700 shadow-2xl">
              <h3 className="text-2xl font-serif text-white mb-8">Solicitar Cotización</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-300">Nombre Completo</label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="Ej. Juan Pérez"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-gray-300">Teléfono</label>
                    <input 
                      type="tel" 
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="Ej. 8888 8888"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium text-gray-300">Servicio de Interés</label>
                  <select 
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none"
                  >
                    <option value="Detallado Interior">Detallado Interior</option>
                    <option value="Detallado Exterior">Detallado Exterior</option>
                    <option value="Paquete Completo Luxe">Paquete Completo Luxe</option>
                    <option value="Tratamiento Cerámico">Tratamiento Cerámico</option>
                    <option value="Otro">Otro (Consultar)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="location" className="text-sm font-medium text-gray-300">Zona de Residencia</label>
                  <select 
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none"
                  >
                    <option value="Escazú">Escazú</option>
                    <option value="Santa Ana">Santa Ana</option>
                    <option value="Pinares">Pinares</option>
                    <option value="Curridabat">Curridabat</option>
                    <option value="Ciudad Colón">Ciudad Colón</option>
                    <option value="Belén">Belén</option>
                    <option value="Otra">Otra Zona</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-gold-500 text-dark-900 font-semibold uppercase tracking-wider rounded-lg hover:bg-gold-400 transition-colors mt-8"
                >
                  Agendar por WhatsApp
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
