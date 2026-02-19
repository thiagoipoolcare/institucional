import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Lightbulb, Target, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Sobre Nós
            </h1>
            <p className="text-xl text-blue-100">
              Conheça a iPoolCare: uma inovação em tratamento de águas de piscinas
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                A iPoolCare emergiu em <span className="font-semibold text-blue-600">2019</span> como uma inovação destinada a repensar o tratamento de piscinas. Com o poder da tecnologia IoT, nossa plataforma mergulha na água e oferece uma gestão de piscinas inteligente, intuitiva e livre de preocupações para todos os amantes da água.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Esqueça o ditado "O que os olhos não veem, o coração não sente". Anos de experiência nos mostraram que há muito mais sob a superfície da água do que as pessoas imaginam e acreditamos no poder dos dados para manter cada piscina sob nosso cuidado límpida e saudável. Meticulosa observação e pesquisa nos ensinaram que equilibrar a química da piscina é essencial, mas não precisa ser uma tarefa complicada e com desperdícios.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Nossa tecnologia IoT atua como os olhos e o cérebro da piscina, monitorando continuamente a qualidade da água e ajustando-se automaticamente para manter tudo em harmonia. Fornecemos informações detalhadas e acessíveis para os administradores e usuários, garantindo que todos os banhistas desfrutem de uma água impecável a qualquer hora.
              </p>
              <p className="text-2xl text-blue-600 font-semibold mt-12">
                A iPoolCare está aqui para elevar o tratamento de piscinas a um novo nível de clareza e facilidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <Card className="bg-white border-none shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-10 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-6 text-blue-600">Missão</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Ser o maior e melhor sistema de controle e monitoramento de qualidade de águas do mercado.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-10 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-6 text-orange-500">Visão</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Entregar aos usuários a certeza de uma água segura, aos administradores a paz de espírito em saber sobre os aspectos da água o tempo todo, aos parceiros um método infalível de tratamento de águas e ao meio ambiente sustentabilidade.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-10 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-6 text-blue-600">Valores</h3>
                <ul className="text-gray-700 text-lg space-y-3 text-left">
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 font-bold">•</span>
                    <span>Promessa feita, promessa cumprida</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 font-bold">•</span>
                    <span>Otimismo</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 font-bold">•</span>
                    <span>Transparência e confiança</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 font-bold">•</span>
                    <span>Aprendizado e melhoria contínuos</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 font-bold">•</span>
                    <span>Relações ganha-ganha</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 font-bold">•</span>
                    <span>Respeito à vida, às pessoas e ao meio ambiente</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;