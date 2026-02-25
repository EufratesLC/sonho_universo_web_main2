import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Localização",
      details: [
        "Av. Julius Nyerere, 123",
        "Maputo, Moçambique",
        "Caixa Postal: 456",
      ],
      color: "text-blue-600",
    },
    {
      icon: Phone,
      title: "Telefones",
      details: [
        "+258 21 XXX XXXX",
        "+258 82 XXX XXXX",
        "WhatsApp: +258 84 XXX XXXX",
      ],
      color: "text-green-600",
    },
    {
      icon: Mail,
      title: "E-mail",
      details: [
        "info@universodossonhos.co.mz",
        "secretaria@universodossonhos.co.mz",
        "direcao@universodossonhos.co.mz",
      ],
      color: "text-purple-600",
    },
    {
      icon: Clock,
      title: "Horários",
      details: [
        "Segunda - Sexta: 07:00 - 17:00",
        "Sábado: 08:00 - 12:00",
        "Domingo: Fechado",
      ],
      color: "text-laranja1",
    },
  ];

  const departments = [
    {
      name: "Secretaria Geral",
      phone: "+258 21 XXX XXX",
      email: "secretaria@universodossonhos.co.mz",
    },
    {
      name: "Admissões",
      phone: "+258 21 XXX XXX",
      email: "admissoes@universodossonhos.co.mz",
    },
    {
      name: "Tesouraria",
      phone: "+258 21 XXX XXX",
      email: "financeiro@universodossonhos.co.mz",
    },
    {
      name: "Coordenação Pedagógica",
      phone: "+258 21 XXX XXX",
      email: "pedagogico@universodossonhos.co.mz",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section
        className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/img21.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-blue-600">Entre em</span>{" "}
            <span className="text-laranja1">Contacto</span>
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto mb-16">
            Estamos aqui para esclarecer suas dúvidas e ajudar você a conhecer
            melhor o Colégio Universo dos Sonhos. Fale conosco!
          </p>
        </div>

        {/* Contact Information Cards */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow bg-white/10 backdrop-blur-sm"
              >
                <CardHeader>
                  <info.icon
                    className={`h-12 w-12 mx-auto mb-4 ${info.color}`}
                  />
                  <CardTitle className="text-lg text-white">
                    {info.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-white text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Departments */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Departments and Quick Info */}
          <div>
            <h2 className="text-3xl text-center font-bold text-gray-900 mb-8">
              Departamentos
            </h2>

            {/* Grid para os departamentos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {departments.map((dept, index) => (
                <Card key={index} className="p-4">
                  <CardHeader className="p-2 pb-0">
                    <CardTitle className="text-base">{dept.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1 text-sm">
                        <Phone className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700">{dept.phone}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm">
                        <Mail className="h-4 w-4 text-blue-600" />
                        <span className="text-gray-700">{dept.email}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* WhatsApp Quick Contact */}
            <Card className="mt-8 bg-gradient-to-r from-green-500 to-green-600 text-white">
              <CardContent className="p-6 text-center">
                <MessageSquare className="h-10 w-10 mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-1">Contacto Rápido</h3>
                <p className="text-sm mb-3">Fale conosco agora via WhatsApp</p>
                <Button
                  asChild
                  className="bg-white text-green-600 hover:bg-green-50 text-sm px-4 py-2"
                >
                  <a
                    href="https://wa.me/258877069961"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Abrir WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Como Chegar
          </h2>
          <Card>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Localização
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <p className="font-medium">Endereço Completo:</p>
                        <p className="text-gray-600">Av. Namaacha,</p>
                        <p className="text-gray-600">Matola Rio, km16</p>
                        <p className="text-gray-600">Moçambique</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg h-64 flex items-center justify-center">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d831.7538081809963!2d32.41891949477114!3d-26.00282336390828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDAwJzEwLjIiUyAzMsKwMjUnMDcuOSJF!5e1!3m2!1spt-PT!2smz!4v1754984335030!5m2!1spt-PT!2smz"
                    width="100%"
                    height="100%"
                    style={{
                      border: 0,
                      borderRadius: "0.5rem",
                      minHeight: "256px",
                    }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section 
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-laranja1 ">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Visite-nos e Conheça Nossa Escola
          </h2>
          <p className="text-lg text-white mb-8">
            Nada substitui conhecer pessoalmente nossas instalações, conhecer
            nossa equipe e sentir o ambiente acolhedor que preparamos para seus
            filhos.
          </p>
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Agendar Visita Guiada
          </Button>
        </div>
      </section>
      */}
      <Footer />
    </div>
  );
};

export default Contact;
