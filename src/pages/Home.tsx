import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Clock, MapPin } from 'lucide-react';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://wynndetailing.com.au/wp-content/uploads/2024/07/Car-Detailing-A-Comprehensive-Guide-to-Pristine-Perfection.jpg" 
            alt="Luxury Car Detailing" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10 text-center md:text-left mt-20 md:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto md:mx-0"
          >
            <span className="text-gold-500 font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm md:text-base mb-4 block">
              Costa Luxe Detailing
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight">
              Detalle Automotriz <br className="hidden md:block" />
              <span className="italic text-gray-300">Premium a Domicilio</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-10 max-w-2xl font-light mx-auto md:mx-0">
              Lujo sin salir de casa. Restauramos y protegemos la belleza de tu vehículo con los más altos estándares de calidad.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4">
              <a 
                href="https://wa.me/50688888888" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gold-500 text-dark-900 font-semibold uppercase tracking-wider rounded w-full sm:w-auto hover:bg-gold-400 transition-colors flex items-center justify-center gap-2"
              >
                Agendar por WhatsApp
              </a>
              <Link 
                to="/servicios" 
                className="px-8 py-4 bg-transparent border border-gray-600 text-white font-semibold uppercase tracking-wider rounded w-full sm:w-auto hover:border-gold-500 hover:text-gold-500 transition-colors"
              >
                Ver Servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { icon: MapPin, title: "Comodidad Total", desc: "Servicio a domicilio en Escazú, Santa Ana, Pinares y Curridabat." },
              { icon: Shield, title: "Productos Premium", desc: "Utilizamos solo las mejores marcas para proteger tu inversión." },
              { icon: Clock, title: "Atención Detallada", desc: "Nos tomamos el tiempo necesario para lograr la perfección." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center p-8 bg-dark-800 rounded-xl border border-dark-700"
              >
                <div className="w-16 h-16 rounded-full bg-dark-700 flex items-center justify-center mb-6 text-gold-500">
                  <feature.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-24 bg-dark-800">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Nuestros Servicios</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Detallado Interior", img: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/572235393_17861923362510894_3648166303998990390_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=Mzc1MjIzNjUzMzY5MzczMzY3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=chkePWVkYXEQ7kNvwHdUV5_&_nc_oc=AdrpxqWGvOgE961610oa-eC_kdBegXysJsmsqfdaXV8GxoI-QK9Uy91u1_ciNgJuVDM&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af11jw8vchoGX8_IevjVBNXUm4myAHiGbrwG7rYda0H-cw&oe=69D55E12", desc: "Limpieza profunda, hidratación de cuero y eliminación de olores." },
              { title: "Detallado Exterior", img: "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/560505119_1367545915049482_7441092741926001294_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=100&ig_cache_key=MzczNjkwMTQ2OTg0MTgyNzU2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=nmeNfmQaOxUQ7kNvwEcIAmp&_nc_oc=Ado4RuqEWaSGyw9V63b3ZTiCvkOV5jYkt2WtMLtur3lW2LwhFmE8lLNpR--eIykYTKo&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-2.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af009x4PRxgz7pPjtTQ2HDSItMPJf_62B_J7crj1gYIlbQ&oe=69D53E0E", desc: "Lavado premium, descontaminación y corrección de pintura." },
              { title: "Paquete Completo", img: "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/558115225_1249197640295436_3817468243353026483_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=110&ig_cache_key=MzczNDI0NzQ2MTExMzEyNjM3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=HWsKcZaCSUEQ7kNvwG_Q1bj&_nc_oc=AdqQwCayuzFxuF86n0-rCihO6S0PLQZlwuE3vpD6FPRyf5l7YBPAFTpm_24TH8VMSW4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af3jJ4h9pcUiuii6FLt8iYUjoiEuxejqTCcvJGFG3lQpCg&oe=69D5566E", desc: "La experiencia definitiva para restaurar tu vehículo por completo." }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative overflow-hidden rounded-xl bg-dark-900 border border-dark-700"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-gold-500 transition-colors">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-6">{service.desc}</p>
                  <Link to="/servicios" className="inline-flex items-center gap-2 text-gold-500 text-sm font-semibold uppercase tracking-wider hover:text-gold-400 transition-colors">
                    Conocer más <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After Section */}
      <section className="py-16 md:py-24 bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Resultados Impecables</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Desliza para ver la transformación. Nos enfocamos en devolver el brillo original y proteger cada superficie.</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <BeforeAfterSlider 
              beforeImage="https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=2070&auto=format&fit=crop&blur=10" // Mocking dirty with blur/different lighting
              afterImage="https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=2070&auto=format&fit=crop"
            />
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-dark-800">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Lo que dicen nuestros clientes</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Carlos M.", location: "Escazú", text: "El nivel de detalle es increíble. Mi Porsche quedó mejor que cuando lo saqué de la agencia. Además, la comodidad de que vengan a la casa no tiene precio." },
              { name: "Ana V.", location: "Santa Ana", text: "Excelente servicio. Muy profesionales y puntuales. El interior de mi camioneta tenía manchas difíciles y las quitaron por completo." },
              { name: "Roberto S.", location: "Pinares", text: "He probado varios lugares, pero Costa Luxe realmente entiende lo que es un servicio premium. El tratamiento cerámico dejó un brillo espectacular." }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-8 bg-dark-900 rounded-xl border border-dark-700 relative"
              >
                <div className="flex gap-1 text-gold-500 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <h4 className="text-white font-serif font-semibold">{testimonial.name}</h4>
                  <span className="text-gray-500 text-sm">{testimonial.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-dark-900/80"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">¿Listo para renovar tu vehículo?</h2>
          <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-2xl mx-auto">Agenda tu cita hoy y experimenta el verdadero lujo en detallado automotriz.</p>
          <Link 
            to="/contacto" 
            className="inline-block w-full sm:w-auto px-10 py-4 bg-gold-500 text-dark-900 font-semibold uppercase tracking-wider rounded hover:bg-gold-400 transition-colors"
          >
            Solicitar Cotización
          </Link>
        </div>
      </section>
    </div>
  );
}
