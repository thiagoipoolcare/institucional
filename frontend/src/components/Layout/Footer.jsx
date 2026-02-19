import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Mail, Phone, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-white">iPoolCare</span>
                <p className="text-xs text-orange-500 font-semibold">Gestão Técnica Inteligente</p>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Tecnologia IoT para gestão inteligente de piscinas com monitoramento 24/7 e conformidade legal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-orange-500">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/art" className="text-gray-400 hover:text-white transition-colors">
                  ART
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-gray-400 hover:text-white transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-gray-400 hover:text-white transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-orange-500">Serviços</h3>
            <ul className="space-y-3 text-gray-400">
              <li>Gestão Operacional</li>
              <li>Suporte Técnico 24/7</li>
              <li>Monitoramento IoT</li>
              <li>ART Inteligente</li>
              <li>Capacitação de Equipes</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-orange-500">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-400">
                <Mail className="w-5 h-5 mr-3 text-blue-500" />
                <a href="mailto:fabiola@ipoolcare.com" className="hover:text-white transition-colors">
                  fabiola@ipoolcare.com
                </a>
              </li>
              <li className="flex items-center text-gray-400">
                <Phone className="w-5 h-5 mr-3 text-blue-500" />
                <a href="https://api.whatsapp.com/send?phone=5511982922298" className="hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  (11) 98292-2298
                </a>
              </li>
            </ul>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} iPoolCare. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;