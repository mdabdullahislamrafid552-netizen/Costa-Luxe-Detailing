import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-800 pt-12 lg:pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <img 
                src="https://i.imgur.com/GIeY1FU.png" 
                alt="Costa Luxe Detailing" 
                className="h-16 md:h-24 w-auto object-contain" 
                referrerPolicy="no-referrer" 
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Detalle automotriz premium a domicilio. Lujo, exclusividad y comodidad directamente en tu hogar.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-dark-900 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-dark-900 transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Inicio</Link></li>
              <li><Link to="/servicios" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Servicios</Link></li>
              <li><Link to="/galeria" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Galería</Link></li>
              <li><Link to="/nosotros" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Sobre Nosotros</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-6">Servicios</h4>
            <ul className="space-y-4">
              <li><Link to="/servicios" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Detallado Interior</Link></li>
              <li><Link to="/servicios" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Detallado Exterior</Link></li>
              <li><Link to="/servicios" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Paquete Completo</Link></li>
              <li><Link to="/servicios" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">Tratamiento Cerámico</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <span>Escazú, Santa Ana, Pinares, Curridabat y alrededores.</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <span>+506 8888 8888</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <span>info@costaluxe.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Costa Luxe Detailing. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-gold-500 transition-colors">Privacidad</a>
            <a href="#" className="text-gray-500 hover:text-gold-500 transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
