import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Contact = () => {
  const contacts = [
    {
      name: 'Fabíola',
      email: 'fabiola@ipoolcare.com',
      phone: '(11) 98292-2298',
      whatsapp: 'https://api.whatsapp.com/send?phone=5511982922298'
    },
    {
      name: 'Mauro',
      email: 'mauro@ipoolcare.com',
      phone: '(11) 98277-0880',
      whatsapp: 'https://api.whatsapp.com/send?phone=5511982770880'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Contatos
            </h1>
            <p className="text-xl text-blue-100">
              Estamos aqui para ajudar e responder a todas as suas perguntas!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <p className="text-xl text-gray-700 leading-relaxed">
              Se você precisar de assistência, informação adicional ou apenas quiser dizer "oi", não hesite em entrar em contato conosco. Ficaremos felizes em ouvir de você e responderemos o mais rápido possível.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {contacts.map((contact, index) => (
              <Card key={index} className="bg-white border-2 border-blue-200 hover:border-blue-500 transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-blue-600 mb-8 text-center">{contact.name}</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center mb-3">
                        <Mail className="w-6 h-6 text-orange-500 mr-3" />
                        <h4 className="text-xl font-semibold text-gray-900">Email</h4>
                      </div>
                      <a href={`mailto:${contact.email}`} className="text-blue-600 hover:text-blue-700 text-lg ml-9 hover:underline">
                        {contact.email}
                      </a>
                    </div>

                    <div>
                      <div className="flex items-center mb-3">
                        <Phone className="w-6 h-6 text-orange-500 mr-3" />
                        <h4 className="text-xl font-semibold text-gray-900">WhatsApp</h4>
                      </div>
                      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 text-lg ml-9 hover:underline">
                        {contact.phone}
                      </a>
                    </div>

                    <div className="pt-4">
                      <Button 
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-6 text-lg transition-all duration-300 hover:scale-105"
                        onClick={() => window.open(contact.whatsapp, '_blank')}
                      >
                        Enviar Mensagem no WhatsApp
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <Card className="bg-blue-50 border-2 border-blue-200">
              <CardContent className="p-8 text-center">
                <Mail className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Contato por Email</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Prefere nos contatar por e-mail? Estamos à disposição! Basta enviar uma mensagem para qualquer um dos endereços acima. Por favor, note que nosso prazo de resposta por e-mail pode ser de até 2 dias úteis.
                </p>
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
          <p className="text-xl text-blue-100 mb-8">
            Entre em contato agora e descubra como podemos transformar a gestão da sua piscina
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;