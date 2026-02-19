import React from 'react';
import { Shield, Activity, FileCheck, Smartphone, Users, CheckCircle, AlertTriangle, BarChart3 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const ART = () => {
  const legislation = [
    {
      icon: Shield,
      title: 'Responsabilidade técnica passiva e reativa',
      color: 'text-orange-500'
    },
    {
      icon: AlertTriangle,
      title: 'Falta de supervisão contínua dos parâmetros',
      color: 'text-orange-500'
    },
    {
      icon: AlertTriangle,
      title: 'Risco operacional elevado sem monitoramento',
      color: 'text-orange-500'
    },
    {
      icon: Users,
      title: 'Equipes operacionais sem capacitação técnica',
      color: 'text-orange-500'
    },
    {
      icon: AlertTriangle,
      title: 'Ausência de transparência para os usuários',
      color: 'text-orange-500'
    },
    {
      icon: FileCheck,
      title: 'Dados técnicos desorganizados e inacessíveis',
      color: 'text-orange-500'
    }
  ];

  const services = [
    {
      icon: BarChart3,
      title: 'Gestão Operacional',
      description: 'Organização de rotinas, manutenção preventiva e controle de produtos químicos.'
    },
    {
      icon: Activity,
      title: 'Suporte Técnico',
      description: 'Equipe especializada disponível para orientação e resolução ágil de problemas.'
    },
    {
      icon: FileCheck,
      title: 'Relatórios e Análises',
      description: 'Dados estruturados e históricos sobre a performance das piscinas.'
    },
    {
      icon: Smartphone,
      title: 'Integração IoT',
      description: 'Compatibilidade total com sistemas de dosagem automática e sensores.'
    }
  ];

  const pillars = [
    {
      icon: Shield,
      title: 'Segurança Jurídica',
      description: 'ART formal com profissional habilitado.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Activity,
      title: 'Gestão Técnica',
      description: 'Análise periódica e diretrizes formais.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Smartphone,
      title: 'Monitoramento 24/7',
      description: 'Tecnologia IoT exclusiva em tempo real.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FileCheck,
      title: 'Transparência',
      description: 'Dados disponíveis 24h para gestão e usuários.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Users,
      title: 'Capacitação',
      description: 'Formação dos "Ninjas da Piscina".',
      color: 'from-blue-500 to-blue-600'
    }
  ];

  const included = [
    {
      number: '1',
      title: 'Responsabilidade Técnica Formal',
      items: [
        'Profissional habilitado responsável',
        'Emissão de ART conforme legislação',
        'Assunção formal da responsabilidade'
      ]
    },
    {
      number: '2',
      title: 'Monitoramento Remoto 24/7',
      items: [
        'Acompanhamento contínuo dos parâmetros',
        'Supervisão da automação de dosagem',
        'Controle remoto da casa de máquinas',
        'Histórico técnico estruturado',
        'Identificação preventiva de falhas'
      ]
    },
    {
      number: '3',
      title: 'Gestão Técnica Contínua',
      items: [
        'Análise periódica de parâmetros',
        'Diretrizes técnicas formais',
        'Relatórios técnicos detalhados',
        'Suporte ao síndico e administração'
      ]
    },
    {
      number: '4',
      title: 'Transparência Total',
      items: [
        'Dados disponíveis 24h por dia',
        'Painel técnico para gestão',
        'Exibição dos parâmetros aos usuários'
      ]
    },
    {
      number: '5',
      title: 'Formação dos "Ninjas da Piscina"',
      items: [
        'Treinamento técnico sobre qualidade da água',
        'Procedimentos seguros de operação',
        'Manuseio correto de produtos químicos',
        'Rotinas preventivas e identificação de riscos',
        'Alinhamento com protocolos iPoolCare'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              ART Inteligente
            </h1>
            <p className="text-2xl md:text-3xl mb-4 text-blue-100">
              Responsabilidade Técnica com Monitoramento 24/7
            </p>
            <p className="text-xl text-blue-200">
              e Formação dos "Ninjas da Piscina"
            </p>
          </div>
        </div>
      </section>

      {/* Legislation Section */}
      <section className="py-24 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <span className="text-orange-500 font-semibold text-lg">Resolução 332/25</span>
              <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mt-2 mb-8">
                O que a legislação exige:
              </h2>
            </div>
            <Card className="bg-white border-none shadow-lg mb-12">
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  A legislação exige <span className="text-blue-600 font-semibold">responsável técnico com emissão de ART</span> para piscinas de uso coletivo. Isso significa que no cenário atual há:
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {legislation.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                        <Icon className={`w-8 h-8 flex-shrink-0 ${item.color}`} />
                        <p className="text-gray-700 leading-relaxed">{item.title}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
            <div className="bg-blue-600 text-white p-8 rounded-2xl text-center">
              <p className="text-2xl font-semibold">
                O resultado: Conformidade legal sem gestão técnica real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <span className="text-orange-500 font-semibold text-lg">Base Sólida</span>
              <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mt-2 mb-8">
                O Que a iPoolCare entrega
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="bg-gradient-to-br from-blue-50 to-white border-2 border-gray-100 hover:border-blue-500 transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-blue-600 mb-3">{service.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <Card className="bg-gradient-to-r from-blue-50 to-orange-50 border-2 border-blue-200">
              <CardContent className="p-8 flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-2xl font-semibold text-gray-800">
                    Transformando soluções em <span className="text-orange-500">Gestão Técnica Inteligente</span> com responsabilidade formal e monitoramento contínuo.
                  </p>
                </div>
                <div className="ml-8 hidden md:block">
                  <Shield className="w-24 h-24 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-600 mb-4">
              iPoolCare ART Inteligente
            </h2>
            <p className="text-xl text-center text-gray-600 mb-16">
              Mais do que cumprir uma exigência legal, entregamos valor real
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Card key={index} className="bg-white border-2 border-gray-100 hover:border-orange-500 transition-all duration-300 hover:shadow-xl">
                    <CardContent className="p-8">
                      <div className={`w-20 h-20 bg-gradient-to-br ${pillar.color} rounded-2xl flex items-center justify-center mb-6`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-blue-600 mb-3">{pillar.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <div className="mt-16 bg-blue-600 text-white p-8 rounded-2xl text-center">
              <p className="text-2xl font-semibold">
                Protege <span className="text-orange-300">juridicamente</span>, <span className="text-orange-300">sanitariamente</span> e <span className="text-orange-300">operacionalmente</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Included Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
                O Que Está Incluso
              </h2>
              <p className="text-xl text-orange-500 font-semibold">OS 5 PILARES DA SOLUÇÃO</p>
            </div>
            <div className="space-y-8">
              {included.map((item, index) => (
                <Card key={index} className="bg-gradient-to-r from-white to-blue-50 border-2 border-blue-200 hover:border-orange-500 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <span className="text-3xl font-bold text-white">{item.number}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-blue-600 mb-4">{item.title}</h3>
                        <ul className="space-y-2">
                          {item.items.map((subItem, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{subItem}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparative Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-600 mb-4">
              Comparativo Estratégico
            </h2>
            <p className="text-xl text-center text-gray-600 mb-16">
              ART Tradicional vs iPoolCare ART Inteligente
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* ART Tradicional */}
              <Card className="bg-gray-50 border-2 border-gray-300">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-gray-600 mb-8 text-center">ART Tradicional</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <FileCheck className="w-8 h-8 text-gray-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase mb-1">Modelo de Atuação</p>
                        <p className="text-gray-700 font-semibold">Documento anual</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Users className="w-8 h-8 text-gray-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase mb-1">Responsabilidade</p>
                        <p className="text-gray-700 font-semibold">Responsabilidade passiva</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <AlertTriangle className="w-8 h-8 text-gray-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase mb-1">Supervisão</p>
                        <p className="text-gray-700 font-semibold">Sem supervisão remota</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Users className="w-8 h-8 text-gray-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase mb-1">Capacitação</p>
                        <p className="text-gray-700 font-semibold">Sem capacitação da equipe</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <AlertTriangle className="w-8 h-8 text-gray-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase mb-1">Transparência</p>
                        <p className="text-gray-700 font-semibold">Sem transparência</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <AlertTriangle className="w-8 h-8 text-gray-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500 uppercase mb-1">Risco</p>
                        <p className="text-gray-700 font-semibold">Risco operacional elevado</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* iPoolCare ART Inteligente */}
              <Card className="bg-gradient-to-br from-blue-50 to-orange-50 border-2 border-blue-500">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-orange-500 mb-8 text-center">iPoolCare ART Inteligente</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <Activity className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-orange-600 uppercase mb-1">Modelo de Atuação</p>
                        <p className="text-gray-800 font-semibold">Gestão técnica contínua</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Shield className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-orange-600 uppercase mb-1">Responsabilidade</p>
                        <p className="text-gray-800 font-semibold">Monitoramento 24/7</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Smartphone className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-orange-600 uppercase mb-1">Supervisão</p>
                        <p className="text-gray-800 font-semibold">Tecnologia IoT exclusiva</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Users className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-orange-600 uppercase mb-1">Capacitação</p>
                        <p className="text-gray-800 font-semibold">Formação dos "Ninjas"</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <FileCheck className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-orange-600 uppercase mb-1">Transparência</p>
                        <p className="text-gray-800 font-semibold">Dados acessíveis aos usuários</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <CheckCircle className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-orange-600 uppercase mb-1">Risco</p>
                        <p className="text-gray-800 font-semibold">Risco mitigado</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="bg-blue-600 text-white p-8 rounded-2xl text-center">
              <p className="text-xl md:text-2xl">
                A ART tradicional protege formalmente.
              </p>
              <p className="text-xl md:text-2xl font-semibold mt-2">
                A iPoolCare ART Inteligente protege <span className="text-orange-300">juridicamente</span>, <span className="text-orange-300">sanitariamente</span> e <span className="text-orange-300">operacionalmente</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
                Requisitos e Planos
              </h2>
              <p className="text-xl text-orange-500 font-semibold">Modelo de Precificação Mensal Recorrente</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
              {/* Requisitos */}
              <Card className="bg-white border-2 border-orange-500 lg:col-span-1">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-blue-600 mb-6">Requisitos para Adesão</h3>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-orange-500 mb-3">ESTRUTURA TÉCNICA</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Casa de máquinas adequada</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Sistema de filtração funcional</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Automação básica de dosagem</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Internet estável</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-orange-500 mb-3">CONDIÇÕES OPERACIONAIS</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Reposição adequada de água</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Manutenção preventiva</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Colaborador responsável</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-orange-500 mb-3">COMPROMISSO</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Cumprimento de protocolos</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">Permissão para auditorias</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Plano Essencial */}
              <Card className="bg-white border-2 border-blue-400 hover:border-blue-600 transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-3xl">🥉</span>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-blue-600 mb-4 text-center">ESSENCIAL</h3>
                  <p className="text-3xl font-bold text-center text-gray-800 mb-6">R$ 2.000 - 2.500</p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">ART + Monitoramento remoto</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Relatório mensal</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Treinamento inicial da equipe</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">1 piscina</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Plano Avançado */}
              <Card className="bg-white border-2 border-gray-400 hover:border-gray-600 transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                      <span className="text-3xl">🥈</span>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-600 mb-4 text-center">AVANÇADO</h3>
                  <p className="text-3xl font-bold text-center text-gray-800 mb-6">R$ 2.500 - 3.000</p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-gray-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Tudo do Essencial +</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-gray-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Relatórios quinzenais</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-gray-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Acompanhamento técnico proativo</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-gray-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Reciclagem anual dos operadores</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Plano Premium */}
              <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-500 hover:border-yellow-600 transition-all duration-300 hover:shadow-xl transform hover:scale-105">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-3xl">👑</span>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-yellow-600 mb-4 text-center">PREMIUM</h3>
                  <p className="text-3xl font-bold text-center text-gray-800 mb-6">R$ 3.000 - 4.000</p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Tudo do Avançado +</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Painel visível aos usuários</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Relatórios personalizados</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Treinamentos presenciais</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Certificação "Ninja da Piscina"</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-blue-600 mb-8">
              Vamos Transformar a Gestão da Sua Piscina?
            </h2>
            <p className="text-2xl text-gray-700 mb-12">
              Garanta segurança jurídica, economia operacional e água saudável sempre.
            </p>
            <Link to="/contato">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-8 text-2xl rounded-full transition-all duration-300 hover:scale-105 shadow-2xl">
                Agende uma Avaliação
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ART;