
import { FileText, CheckCircle, Calendar, CreditCard, Users, Phone } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Admissions = () => {
  const admissionSteps = [
    {
      icon: FileText,
      title: "1. Pré-inscrição",
      description: "Preencha o formulário online ou visite nossa secretaria para iniciar o processo."
    },
    {
      icon: Users,
      title: "2. Entrevista",
      description: "Entrevista com a família para conhecer melhor o aluno e suas necessidades."
    },
    {
      icon: CheckCircle,
      title: "3. Avaliação",
      description: "Avaliação pedagógica adequada à idade e série pretendida."
    },
    {
      icon: Calendar,
      title: "4. Matrícula",
      description: "Confirmação da vaga e finalização da matrícula com documentação completa."
    }
  ];

  const requiredDocs = [
    "Certidão de nascimento (cópia autenticada)",
    "Boletim escolar do ano anterior",
    "Declaração de transferência (se aplicável)",
    "Comprovante de residência",
    "Fotocópias do BI dos pais/responsáveis",
    "Fotografias tipo passe (4 unidades)",
    "Certificado médico",
    "Comprovante de vacinação atualizado"
  ];

  const scholarshipTypes = [
    {
      title: "Bolsa de Mérito Acadêmico",
      percentage: "Até 50%",
      description: "Para alunos com excelente desempenho acadêmico"
    },
    {
      title: "Bolsa Social",
      percentage: "Até 70%",
      description: "Para famílias em situação de vulnerabilidade social"
    },
    {
      title: "Bolsa Desportiva",
      percentage: "Até 30%",
      description: "Para alunos com talento excepcional no desporto"
    },
    {
      title: "Bolsa Artística",
      percentage: "Até 30%",
      description: "Para alunos com talentos nas artes visuais ou música"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />
      
      {/* Hero Section */}
      <section
  className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
  style={{
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/img18.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
  <div className="max-w-7xl mx-auto text-center">
    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
      <span className="text-blue-600">Processo de</span>{" "}
      <span className="text-laranja1">Admissões</span>
    </h1>
    <p className="text-xl text-white max-w-3xl mx-auto">
      Junte-se à nossa família educacional! Conheça nosso processo de admissão
      simples e transparente para garantir a vaga do seu filho.
    </p>
  </div>

  <div className="max-w-7xl mx-auto mt-16">
    <h2 className="text-3xl font-bold text-center text-white mb-12">{/*Como Funciona*/}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {admissionSteps.map((step, index) => (
        <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-white/10 backdrop-blur-sm">
          <CardHeader>
            <step.icon className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <CardTitle className="text-lg text-white">{step.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-white">{step.description}</CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>


      {/* Documentos Necessários */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Documentos Necessários</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Para completar o processo de matrícula, certifique-se de ter em mãos 
                todos os documentos listados abaixo. Nossa equipe está disponível para 
                esclarecer qualquer dúvida.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-3">Dica Importante:</h3>
                <p className="text-blue-700 text-sm">
                  Organize todos os documentos com antecedência para agilizar o processo. 
                  Documentos estrangeiros devem ser traduzidos e autenticados.
                </p>
              </div>
            </div>
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Lista de Documentos</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {requiredDocs.map((doc, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário de Pré-inscrição 
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Formulário de Pré-inscrição</h2>
          <Card>
            <CardHeader>
              <CardTitle>Dados do Aluno</CardTitle>
              <CardDescription>
                Preencha os dados abaixo para iniciar o processo de admissão
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="student-name">Nome Completo do Aluno</Label>
                  <Input id="student-name" placeholder="Nome completo" />
                </div>
                <div>
                  <Label htmlFor="birth-date">Data de Nascimento</Label>
                  <Input id="birth-date" type="date" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="grade">Série Pretendida</Label>
                  <select id="grade" className="w-full p-2 border border-gray-300 rounded-md">
                    <option value="">Selecione a série</option>
                    <option value="1-classe">1ª Classe</option>
                    <option value="2-classe">2ª Classe</option>
                    <option value="3-classe">3ª Classe</option>
                    <option value="4-classe">4ª Classe</option>
                    <option value="5-classe">5ª Classe</option>
                    <option value="6-classe">6ª Classe</option>
                    <option value="7-classe">7ª Classe</option>
                    <option value="8-classe">8ª Classe</option>
                    <option value="9-classe">9ª Classe</option>
                    <option value="10-classe">10ª Classe</option>
                    <option value="11-classe">11ª Classe</option>
                    <option value="12-classe">12ª Classe</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="school-year">Ano Letivo</Label>
                  <select id="school-year" className="w-full p-2 border border-gray-300 rounded-md">
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="parent-name">Nome do Responsável</Label>
                  <Input id="parent-name" placeholder="Nome completo do responsável" />
                </div>
                <div>
                  <Label htmlFor="parent-phone">Telefone</Label>
                  <Input id="parent-phone" placeholder="+258 XX XXX XXXX" />
                </div>
              </div>

              <div>
                <Label htmlFor="parent-email">E-mail</Label>
                <Input id="parent-email" type="email" placeholder="email@exemplo.com" />
              </div>

              <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
                Enviar Pré-inscrição
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
      */}

      {/* Bolsas de Estudo 
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Bolsas de Estudo</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Acreditamos que a educação de qualidade deve ser acessível. Por isso, oferecemos 
            diversos tipos de bolsas de estudo para apoiar famílias e reconhecer talentos excepcionais.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {scholarshipTypes.map((scholarship, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CreditCard className="h-12 w-12 mx-auto mb-4 text-green-600" />
                  <CardTitle className="text-lg">{scholarship.title}</CardTitle>
                  <div className="text-2xl font-bold text-green-600">{scholarship.percentage}</div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{scholarship.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
              <Phone className="mr-2 h-4 w-4" />
              Saiba Mais Sobre Bolsas
            </Button>
          </div>
        </div>
      </section>
     */}
      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-laranja1">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Pronto para Começar?
          </h2>
          <p className="text-lg text-white mb-8">
            Nossa equipe está pronta para recebê-los e esclarecer todas as suas dúvidas. 
            Agende uma visita e conheça de perto nossa infraestrutura e metodologia.
          </p>
          {/** 
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
              Agendar Visita
            </Button>
            <Button size="lg" variant="outline" className="border-gray-800 text-gray-800 hover:bg-gray-100">
              <Phone className="mr-2 h-4 w-4" />
              Falar Conosco
            </Button>
          </div>
          */}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Admissions;
