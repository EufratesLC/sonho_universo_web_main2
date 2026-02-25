import {
  Calendar,
  User,
  ArrowRight,
  Trophy,
  BookOpen,
  Users,
  Award,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const News = () => {
  const featuredNews = {
    title:
      "Alunos do Colégio Universo dos Sonhos Conquistam 1º Lugar na Olimpíada Nacional de Matemática",
    date: "15 de Novembro, 2024",
    author: "Direção Pedagógica",
    image: "🏆",
    excerpt:
      "Nossa equipe de matemática brilhou na competição nacional, trazendo para casa o troféu de campeão. Este resultado reflete o comprometimento dos nossos professores e a dedicação dos alunos.",
    content:
      "É com imenso orgulho que anunciamos a conquista do 1º lugar na Olimpíada Nacional de Matemática pelos nossos talentosos alunos. A equipe, formada por estudantes da 10ª, 11ª e 12ª classes, demonstrou excelência em resolução de problemas complexos e raciocínio lógico.",
  };

  const recentNews = [
    {
      title:
        "Festival de Talentos 2024 Celebra a Criatividade dos Nossos Alunos",
      date: "10 de Novembro, 2024",
      author: "Coordenação Artística",
      category: "Eventos",
      icon: "🎭",
      excerpt:
        "Uma noite inesquecível de música, teatro e dança que mostrou o talento excepcional dos nossos estudantes.",
    },
    {
      title:
        "Nova Parceria com Universidade Eduardo Mondlane Amplia Oportunidades",
      date: "5 de Novembro, 2024",
      author: "Direção Acadêmica",
      category: "Parcerias",
      icon: "🎓",
      excerpt:
        "Acordo de cooperação oferece bolsas de estudo e programas de preparação universitária para nossos alunos.",
    },
    {
      title:
        "Projeto de Sustentabilidade Ambiental Ganha Reconhecimento Nacional",
      date: "1 de Novembro, 2024",
      author: "Clube de Ciências",
      category: "Sustentabilidade",
      icon: "🌱",
      excerpt:
        "Iniciativa estudantil de reciclagem e energia solar é premiada pelo Ministério do Ambiente.",
    },
    {
      title: "Renovação da Biblioteca com Tecnologia Digital",
      date: "28 de Outubro, 2024",
      author: "Administração",
      category: "Infraestrutura",
      icon: "📚",
      excerpt:
        "Novo espaço de aprendizagem integra livros físicos com recursos digitais e espaços colaborativos.",
    },
    {
      title: "Equipe de Futebol Conquista Torneio Intercolegiado",
      date: "25 de Outubro, 2024",
      author: "Coordenação Desportiva",
      category: "Desporto",
      icon: "⚽",
      excerpt:
        "Vitória por 3-1 na final demonstra o trabalho em equipe e dedicação dos nossos atletas estudantis.",
    },
    {
      title: "Semana da Ciência Inspira Futuros Investigadores",
      date: "20 de Outubro, 2024",
      author: "Departamento de Ciências",
      category: "Educação",
      icon: "🔬",
      excerpt:
        "Experimentos, palestras e demonstrações práticas despertam o interesse científico nos alunos.",
    },
  ];

  const upcomingEvents = [
    {
      title: "Cerimónia de Formatura da 12ª Classe",
      date: "15 de Dezembro, 2024",
      time: "18:00",
      location: "Auditório Principal",
    },
    {
      title: "Feira de Universidades",
      date: "10 de Dezembro, 2024",
      time: "09:00 - 16:00",
      location: "Ginásio Poliesportivo",
    },
    {
      title: "Concerto de Natal do Coral",
      date: "20 de Dezembro, 2024",
      time: "19:00",
      location: "Auditório Principal",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section
        className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/img20.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-6">
            <span className="text-blue-600">Notícias</span> e{" "}
            <span className="text-laranja1">Eventos</span>
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Fique por dentro de todas as novidades, conquistas e eventos que
            marcam a vida escolar do Colégio Universo dos Sonhos.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="text-4xl">{featuredNews.image}</div>
                    <div>
                      <div className="flex items-center space-x-4 text-blue-200 text-sm">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{featuredNews.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{featuredNews.author}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                    {featuredNews.title}
                  </h2>
                  <p className="text-blue-100 mb-6">{featuredNews.content}</p>
                </div>
                <div className="text-center">
                  <Trophy className="h-24 w-24 mx-auto mb-4 text-laranja1" />
                  <Button
                    variant="secondary"
                    className="bg-white text-blue-600 hover:bg-blue-50"
                  >
                    Ler Mais
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Recent News */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Notícias Recentes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentNews.map((news, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{news.icon}</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {news.category}
                    </span>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">
                    {news.title}
                  </CardTitle>
                  <div className="flex items-center space-x-4 text-gray-500 text-sm">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{news.date}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    {news.excerpt}
                  </CardDescription>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-blue-600 border-blue-600 hover:bg-blue-50"
                  >
                    Ler Mais
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Próximos Eventos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200"
              >
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="h-5 w-5 text-yellow-600" />
                    <span className="text-yellow-700 font-medium text-sm">
                      {event.date}
                    </span>
                  </div>
                  <CardTitle className="text-lg text-gray-900">
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">Horário:</span>
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">Local:</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup 
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Mantenha-se Informado</h2>
          <p className="text-xl text-blue-100 mb-8">
            Receba as últimas notícias, eventos e conquistas do Colégio Universo dos Sonhos 
            diretamente no seu e-mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Seu e-mail"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium">
              Inscrever-se
            </Button>
          </div>
        </div>
      </section>
    */}
      <Footer />
    </div>
  );
};

export default News;
