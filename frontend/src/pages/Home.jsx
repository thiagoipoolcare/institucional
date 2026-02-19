import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Shield, BarChart3, Wifi, CheckCircle, Users, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = () => {
  const solutions = [
    {
      icon: Droplets,
      title: 'CPU e Software Inteligente',
      description: 'Tecnologias avançadas de comunicação para gerenciar e monitorar a qualidade em tempo real, prevenindo problemas e garantindo água saudável.'
    },
    {
      icon: Zap,
      title: 'Automação Completa',
      description: 'Sensores e dosadores controlados por algoritmos avançados, ajustando a dosagem dos produtos para cada tipo de piscina.'
    },
    {
      icon: Users,
      title: 'Treinamento e Capacitação',
      description: 'Os "ninjas" são treinados para monitoramento local e para realizar cuidados estéticos.'
    },
    {
      icon: BarChart3,
      title: 'Visualização em Tempo Real',
      description: 'Banhistas e administradores têm acesso direto de qualquer lugar remoto, além de monitores na área da piscina.'
    }
  ];

  const advantages = [
    {
      title: 'Prevenção',
      items: ['Alertas automáticos sobre problemas', 'Menor risco de exposição à Vigilância Sanitária', 'Redução de passivos trabalhistas']
    },
    {
      title: 'Sustentabilidade',
      items: ['Menor troca da água', 'Redução do uso das bombas', 'Menor impacto ambiental']
    },
    {
      title: 'Praticidade',
      items: ['Gestão e manutenção da automação', 'Controle de parâmetros com garantia', 'Relatórios automáticos']
    },
    {
      title: 'Satisfação do Usuário',
      items: ['Usuário mais satisfeito', 'Menos reclamações', 'Superação das expectativas']
    }
  ];

  const benefits = [
    'Liberdade para todos nadarem na água sem risco de contaminações',
    'Sem excesso de produtos químicos. Mergulho liberado!',
    'Maior disponibilidade da piscina. Água boa o tempo todo',
    'Sem o mau cheiro da cloramina',
    'Conhecimento da temperatura e qualidade da água antes de entrar',
    'Sem cabelos ressecados e sem pele coçando'
  ];

  const testimonials = [
    {
      text: 'Agora eu entro na água para dar aula e sinto uma grande diferença em relação às outras piscinas onde sou professor. É muito bom poder ver como está a água aqui na TV.',
      author: 'Professor de Natação'
    },
    {
      text: 'Todos estão comentando como está linda a piscina coberta. Desde que a iPoolCare esta aqui, nunca mais tivemos problemas.',
      author: 'Ninja da Piscina'
    },
    {
      text: 'Eu nunca mais me preocupei com a piscina e ainda a iPoolCare me avisa antes de acontecer um problema... Foi assim com o aquecedor da interna e com a bomba da piscina grande.',
      author: 'Gestor'
    },
    {
      text: 'Antes tinha um cheiro estranho na piscina, eu não deixava o meu filho ficar muito tempo, senão ele ficava com coceira e cheiro de cloro. Agora está ótima, estamos muito satisfeitos!',
      author: 'Morador'
    },
    {
      text: 'Depois da iPoolCare reduzimos o consumo de água e de energia e zeramos as reclamações dos moradores em relação à qualidade da água.',
      author: 'Gestora'
    },
    {
      text: 'Antes chegamos a usar três empresas ao mesmo tempo para tratar a nossa piscina, que é a nossa "cereja do bolo"... A iPoolCare sozinha resolveu todas as nossas ofensivas em relação a piscina, agora ela é um orgulho nosso.',
      author: 'Gestor'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1647405185667-98b892c3b2d5?q=80&w=2000)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}></div>
          </div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              A Água iPoolCare
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
              Soluções inovadoras para gestão técnica de piscinas com tecnologia IoT
            </p>
            <Link to="/contato">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg transition-all duration-300 hover:scale-105">
                Entre em Contato <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Sabe todos aqueles problemas que administrar uma piscina traz?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Administrar uma piscina envolve uma série de desafios que vão além do simples cuidado com a água. É necessário um planejamento eficiente, conhecimento técnico e uma gestão atenta para garantir que a piscina permaneça um local de lazer seguro e saudável.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Nossa Solução
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Card key={index} className="border-2 border-gray-100 hover:border-blue-500 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{solution.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{solution.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Vantagens para os Administradores
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {advantages.map((advantage, index) => (
              <Card key={index} className="bg-white border-2 border-gray-100 hover:border-orange-400 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-6">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-blue-600">{advantage.title}</h3>
                  <ul className="space-y-3">
                    {advantage.items.map((item, i) => (
                      <li key={i} className="text-gray-600 flex items-start">
                        <span className="text-orange-500 mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Benefícios para os Usuários
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-gradient-to-br from-blue-50 to-white border-none hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                    <p className="text-gray-700 leading-relaxed">{benefit}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1667984550719-1c44d1d07ed7?q=80&w=2000)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Wifi className="w-20 h-20 mx-auto mb-8 text-orange-500" />
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Nossa Tecnologia
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              Tecnologia <span className="text-orange-500 font-bold">exclusiva e proprietária</span> criada por nós para garantir um <span className="text-orange-500 font-bold">tratamento infalível</span> da água da piscina. Inclui <span className="font-semibold">hardware, software</span>, plataforma de <span className="font-semibold">monitoramento e controle remoto</span>, além de <span className="font-semibold">comunicação em tempo real</span> para garantir eficiência e precisão em todo o processo.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Depoimentos de Nossos Clientes
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-to-br from-blue-50 to-white border-2 border-gray-100 hover:border-blue-500 transition-all duration-300">
                <CardContent className="p-8">
                  <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                  <p className="text-blue-600 font-semibold">{testimonial.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <Card className="bg-white border-2 border-blue-200 hover:border-blue-500 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Shield className="w-16 h-16 mx-auto mb-6 text-blue-600" />
                <h3 className="text-2xl font-bold mb-6 text-blue-600">Missão</h3>
                <p className="text-gray-700 leading-relaxed">
                  Ser o maior e melhor sistema de controle e monitoramento de qualidade de águas do mercado.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-2 border-orange-200 hover:border-orange-500 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Droplets className="w-16 h-16 mx-auto mb-6 text-orange-500" />
                <h3 className="text-2xl font-bold mb-6 text-orange-500">Visão</h3>
                <p className="text-gray-700 leading-relaxed">
                  Entregar aos usuários a certeza de uma água segura, aos administradores a paz de espírito e ao meio ambiente sustentabilidade.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-2 border-blue-200 hover:border-blue-500 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <CheckCircle className="w-16 h-16 mx-auto mb-6 text-blue-600" />
                <h3 className="text-2xl font-bold mb-6 text-blue-600">Valores</h3>
                <ul className="text-gray-700 space-y-2 text-left">
                  <li>• Promessa feita, promessa cumprida</li>
                  <li>• Otimismo</li>
                  <li>• Transparência e confiança</li>
                  <li>• Melhoria contínua</li>
                  <li>• Relações ganha-ganha</li>
                  <li>• Respeito à vida e ao meio ambiente</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Pronto para um mergulho na era da tecnologia inteligente?
          </h2>
          <Link to="/contato">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg transition-all duration-300 hover:scale-105">
              Entre em Contato Agora <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;