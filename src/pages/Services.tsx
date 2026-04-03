import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function Services() {
  const services = [
    {
      id: 'interior',
      title: 'Detallado Interior',
      price: 'Desde $120',
      image: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/572235393_17861923362510894_3648166303998990390_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=Mzc1MjIzNjUzMzY5MzczMzY3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=chkePWVkYXEQ7kNvwHdUV5_&_nc_oc=AdrpxqWGvOgE961610oa-eC_kdBegXysJsmsqfdaXV8GxoI-QK9Uy91u1_ciNgJuVDM&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af11jw8vchoGX8_IevjVBNXUm4myAHiGbrwG7rYda0H-cw&oe=69D55E12',
      description: 'Restauramos el interior de tu vehículo a su estado original, eliminando suciedad, manchas y olores, mientras protegemos los materiales.',
      features: [
        'Aspirado profundo de asientos, alfombras y baúl',
        'Limpieza y acondicionamiento de plásticos y vinilos',
        'Lavado de tapicería (tela o cuero)',
        'Hidratación premium para asientos de cuero',
        'Limpieza de cielo raso',
        'Desinfección y eliminación de olores con ozono',
        'Limpieza de vidrios interiores'
      ]
    },
    {
      id: 'exterior',
      title: 'Detallado Exterior',
      price: 'Desde $150',
      image: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/560505119_1367545915049482_7441092741926001294_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=100&ig_cache_key=MzczNjkwMTQ2OTg0MTgyNzU2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=nmeNfmQaOxUQ7kNvwEcIAmp&_nc_oc=Ado4RuqEWaSGyw9V63b3ZTiCvkOV5jYkt2WtMLtur3lW2LwhFmE8lLNpR--eIykYTKo&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-2.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af009x4PRxgz7pPjtTQ2HDSItMPJf_62B_J7crj1gYIlbQ&oe=69D53E0E',
      description: 'Devolvemos el brillo profundo a la pintura de tu auto, eliminando contaminantes y aplicando protección duradera.',
      features: [
        'Lavado premium a mano con técnica de dos baldes',
        'Descontaminación química y mecánica (Clay Bar)',
        'Limpieza profunda de aros y llantas',
        'Acondicionamiento de plásticos exteriores',
        'Corrección de pintura (1 paso para eliminar marcas leves)',
        'Aplicación de cera premium o sellador sintético',
        'Limpieza de vidrios exteriores'
      ]
    },
    {
      id: 'completo',
      title: 'Paquete Completo Luxe',
      price: 'Desde $250',
      image: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/558115225_1249197640295436_3817468243353026483_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=110&ig_cache_key=MzczNDI0NzQ2MTExMzEyNjM3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=HWsKcZaCSUEQ7kNvwG_Q1bj&_nc_oc=AdqQwCayuzFxuF86n0-rCihO6S0PLQZlwuE3vpD6FPRyf5l7YBPAFTpm_24TH8VMSW4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-1.fna&_nc_gid=z32NxT6KagzS-P-7LhMcGg&_nc_ss=7a32e&oh=00_Af3jJ4h9pcUiuii6FLt8iYUjoiEuxejqTCcvJGFG3lQpCg&oe=69D5566E',
      description: 'La experiencia definitiva. Combinamos nuestro detallado interior y exterior para una transformación total de tu vehículo.',
      features: [
        'Incluye todos los servicios del Detallado Interior',
        'Incluye todos los servicios del Detallado Exterior',
        'Restauración de focos (si es necesario)',
        'Limpieza básica de motor',
        'Tratamiento repelente de agua en parabrisas',
        'Atención prioritaria en agendamiento'
      ],
      featured: true
    }
  ];

  return (
    <div className="pt-20 pb-16 md:pt-24 md:pb-20 bg-dark-900 min-h-screen">
      {/* Header */}
      <div className="container mx-auto px-4 sm:px-6 mb-12 md:mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Nuestros Servicios</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Soluciones de detallado premium diseñadas para proteger tu inversión y mantener tu vehículo impecable.
          </p>
        </motion.div>
      </div>

      {/* Services List */}
      <div className="container mx-auto px-4 sm:px-6">
        <div className="space-y-16 md:space-y-24">
          {services.map((service, idx) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-dark-700">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {service.featured && (
                    <div className="absolute top-6 right-6 bg-gold-500 text-dark-900 text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg">
                      Más Popular
                    </div>
                  )}
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <div className="mb-4 flex items-baseline gap-4">
                  <h2 className="text-3xl md:text-4xl font-serif text-white">{service.title}</h2>
                </div>
                <p className="text-gold-500 font-medium mb-6">{service.price}</p>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                  {service.description}
                </p>
                
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-gray-300">
                      <div className="mt-1 w-5 h-5 rounded-full bg-dark-800 border border-dark-700 flex items-center justify-center shrink-0 text-gold-500">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href={`https://wa.me/50688888888?text=Hola,%20me%20interesa%20agendar%20el%20servicio%20de%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block w-full sm:w-auto text-center px-8 py-4 font-semibold uppercase tracking-wider rounded transition-colors ${
                    service.featured 
                      ? 'bg-gold-500 text-dark-900 hover:bg-gold-400' 
                      : 'bg-dark-800 text-white border border-dark-700 hover:border-gold-500 hover:text-gold-500'
                  }`}
                >
                  Agendar Servicio
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
