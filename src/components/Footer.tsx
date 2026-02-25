import { MapPin, Phone, Mail, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-900 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/logo.png"
                alt="Logotipo"
                className="w-16 h-14 sm:w-[70px] sm:h-[60px] object-contain"
              ></img>
              <div className="text-lg font-bold text-white">
                Colégio Universo dos Sonhos
              </div>
            </div>
            <p className="text-blue-200 text-sm mb-4">
              Formando mentes brilhantes para o futuro através de uma educação
              de excelência no coração de Moçambique.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61559077656730"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-5 w-5 text-blue-200 hover:text-laranja2 cursor-pointer transition-colors" />
              </a>
              <a
                href="https://www.instagram.com/colus_mz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5 text-blue-200 hover:text-laranja2 cursor-pointer transition-colors" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-laranja2">
              Links Rápidos
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/sobre"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  to="/curriculo"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  Currículo
                </Link>
              </li>
              <li>
                <Link
                  to="/admissoes"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  Admissões
                </Link>
              </li>
              <li>
                <Link
                  to="/vida-escolar"
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  Vida Escolar
                </Link>
              </li>
            </ul>
          </div>

          {/* Contactos */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-laranja2">
              Contactos
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-laranja2" />
                <span className="text-blue-200 text-sm">
                  Maputo, Moçambique
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-laranja2" />
                <span className="text-blue-200 text-sm">
                  +258 847000242 | 847000224
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-laranja2" />
                <span className="text-blue-200 text-sm">Info@colus.ac.mz</span>
              </div>
            </div>
          </div>

          {/* Horários */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-laranja2">
              Horários
            </h3>
            <div className="space-y-2">
              <p className="text-blue-200 text-sm">Segunda - Sexta</p>
              <p className="text-white text-sm font-medium">07:00 - 17:00</p>
              <p className="text-blue-200 text-sm">Sábado</p>
              <p className="text-white text-sm font-medium">08:00 - 12:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-8 text-center">
          <p className="text-blue-200 text-sm">
            © 2026 Colégio Universo dos Sonhos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
