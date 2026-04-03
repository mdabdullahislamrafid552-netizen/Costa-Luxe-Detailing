import { motion } from 'motion/react';
import { Award, ShieldCheck, ThumbsUp } from 'lucide-react';

export function About() {
  return (
    <div className="pt-20 pb-16 md:pt-24 md:pb-20 bg-dark-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-dark-700">
              <img 
                src="https://autobrains.pk/wp-content/webp-express/webp-images/uploads/2024/07/car-detailing-services.png.webp" 
                alt="Detallado Automotriz Profesional" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <p className="text-gold-500 font-serif text-2xl italic">"La perfección no es un detalle, los detalles hacen la perfección."</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-6">Sobre Nosotros</h1>
            <div className="w-20 h-1 bg-gold-500 mb-8"></div>
            
            <p className="text-xl text-gray-300 mb-6 font-light leading-relaxed">
              Costa Luxe Detailing ofrece una experiencia de detallado automotriz premium directamente en tu hogar.
            </p>
            
            <p className="text-gray-400 mb-10 leading-relaxed">
              Nacimos con la visión de transformar la industria del cuidado automotriz en Costa Rica. Entendemos que tu tiempo es valioso y tu vehículo es una inversión importante. Por eso, llevamos nuestro estudio de detallado de alta gama hasta la puerta de tu casa, brindando resultados excepcionales sin que tengas que desplazarte.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <div className="flex gap-4">
                <div className="mt-1 text-gold-500">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-2">Calidad Premium</h4>
                  <p className="text-sm text-gray-500">Utilizamos exclusivamente productos de la más alta gama a nivel mundial.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 text-gold-500">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-2">Garantía de Satisfacción</h4>
                  <p className="text-sm text-gray-500">No nos vamos hasta que tu vehículo luzca impecable y estés 100% satisfecho.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 text-gold-500">
                  <ThumbsUp size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-2">Comodidad Absoluta</h4>
                  <p className="text-sm text-gray-500">Servicio a domicilio totalmente equipado. Solo necesitamos espacio para trabajar.</p>
                </div>
              </div>
            </div>

            <a 
              href="https://wa.me/50688888888" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto text-center px-8 py-4 bg-gold-500 text-dark-900 font-semibold uppercase tracking-wider rounded hover:bg-gold-400 transition-colors"
            >
              Contactar Ahora
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
