import {
  ArrowRight,
  Users,
  BookOpen,
  Trophy,
  Star,
  Calendar,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Home = () => {
  const highlights = [
    {
      icon: BookOpen,
      title: "Ensino Primário",
      description: "Base sólida para o desenvolvimento acadêmico e pessoal",
      color: "text-blue-600",
    },
    {
      icon: Users,
      title: "Ensino Secundário",
      description:
        "Preparação completa para o ensino superior e vida profissional",
      color: "text-green-600",
    },
    {
      icon: Trophy,
      title: "Atividades Extracurriculares",
      description: "Desenvolvimento de talentos em desporto, arte e cultura",
      color: "text-laranja1",
    },
    {
      icon: Star,
      title: "Admissões",
      description: "Processo simples e transparente para novos alunos",
      color: "text-purple-600",
    },
  ];

  const news = [
    {
      title: "Início do Ano Letivo 2024",
      date: "15 de Janeiro",
      description:
        "Bem-vindos ao novo ano letivo! Novos projetos e desafios aguardam nossos alunos.",
    },
    {
      title: "Festival de Talentos",
      date: "10 de Março",
      description:
        "Celebramos a criatividade dos nossos alunos no festival anual de talentos.",
    },
    {
      title: "Competição de Matemática",
      date: "5 de Abril",
      description:
        "Nossos alunos brilharam na competição nacional de matemática.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 min-h-[70vh] bg-black text-white">
        {/* Overlay escuro + imagem de fundo */}
        <div
          className="absolute inset-0 bg-black/40 z-0 pointer-events-none"
          style={{
            backgroundImage: `url('/img24.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.9,
          }}
        />

        {/* Conteúdo do Hero */}
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-azul">Formando mentes</span>
            <br />
            <span className="text-laranja1">brilhantes</span> para o futuro
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            No Colégio Universo dos Sonhos, proporcionamos uma educação de
            excelência que combina conhecimento acadêmico, valores humanos e
            preparação para a vida.
          </p>
          {/*      
    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
      <Button
        size="lg"
        className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
      >
        Agende uma Visita
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <Button
        size="lg"
        variant="outline"
        className="border-white text-white hover:bg-white hover:text-blue-600 bg-white/10 backdrop-blur-sm"
      >
        Inscreva-se Agora
      </Button>
    </div>
    */}
        </div>

        {/* Destaques */}
        <div className="relative z-10 text-gray-900 py-16 px-4 sm:px-6 lg:px-8">
          {/*<h2 className="text-3xl font-bold text-center mb-12">Excelência Educacional</h2>*/}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300 bg-white/10 backdrop-blur-sm"
              >
                <CardHeader className="text-center">
                  <item.icon
                    className={`h-12 w-12 mx-auto mb-4 ${item.color}`}
                  />
                  <CardTitle className="text-lg text-white">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-white">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Mais de 20 Anos Formando Gerações
              </h2>
              <p className="text-blue-100 mb-6 text-lg">
                Somos uma instituição comprometida com a excelência educacional,
                proporcionando um ambiente acolhedor onde cada aluno pode
                desenvolver todo seu potencial acadêmico, criativo e humano.
              </p>
              <Link to="/sobre">
                <Button
                  variant="secondary"
                  className="bg-white text-blue-600 hover:bg-blue-50"
                >
                  Conheça Nossa História
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-laranja2">500+</div>
                  <div className="text-blue-100">Alunos Ativos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-laranja2">50+</div>
                  <div className="text-blue-100">Professores</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-laranja2">20+</div>
                  <div className="text-blue-100">Anos de Experiência</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-laranja2">95%</div>
                  <div className="text-blue-100">Taxa de Sucesso</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section 
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Notícias e Eventos
            </h2>
            <Link to="/noticias">
              <Button variant="outline">
                Ver Todas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="flex items-center space-x-2 text-blue-600 text-sm mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>{item.date}</span>
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8  bg-laranja1">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Faça Parte da Nossa Família
          </h2>
          <p className="text-lg text-white mb-8">
            Junte-se a nós e proporcione ao seu filho uma educação que vai além
            dos livros, formando cidadãos conscientes e preparados para os
            desafios do futuro.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissoes">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Processo de Admissão
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/contactos">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-800 text-gray-800 hover:bg-gray-100"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Entre em Contacto
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
