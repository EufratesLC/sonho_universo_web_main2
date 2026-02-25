import {
  Music,
  Trophy,
  Camera,
  Palette,
  Globe,
  Users,
  Calendar,
  Star,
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

const SchoolLife = () => {
  const activities = [
    {
      icon: Music,
      title: "Música e Coral",
      description:
        "Desenvolvimento musical através de coral, banda escolar e aulas de instrumentos",
      color: "text-purple-600",
    },
    {
      icon: Trophy,
      title: "Desporto",
      description: "Futebol, basquetebol, atletismo, natação e artes marciais",
      color: "text-green-600",
    },
    {
      icon: Palette,
      title: "Artes Visuais",
      description:
        "Pintura, desenho, escultura e artes digitais para expressar criatividade",
      color: "text-blue-600",
    },
    {
      icon: Globe,
      title: "Clube de Idiomas",
      description: "Prática conversacional em inglês e francês com nativos",
      color: "text-laranja1",
    },
    {
      icon: Users,
      title: "Teatro e Drama",
      description:
        "Desenvolvimento da expressão corporal e oratória através do teatro",
      color: "text-red-600",
    },
    {
      icon: Star,
      title: "Clube de Ciências",
      description:
        "Experimentos, robótica e projetos de investigação científica",
      color: "text-indigo-600",
    },
  ];

  const events = [
    {
      title: "Festival de Talentos",
      date: "Março",
      description: "Celebração anual dos talentos artísticos dos nossos alunos",
      image: "🎭",
    },
    {
      title: "Feira de Ciências",
      date: "Maio",
      description:
        "Exposição dos projetos científicos desenvolvidos pelos alunos",
      image: "🔬",
    },
    {
      title: "Jogos Desportivos",
      date: "Julho",
      description: "Competições desportivas interturmas e intercolegiados",
      image: "🏆",
    },
    {
      title: "Semana Cultural",
      date: "Setembro",
      description: "Celebração da diversidade cultural moçambicana e mundial",
      image: "🌍",
    },
    {
      title: "Formatura",
      date: "Dezembro",
      description: "Cerimônia de graduação dos alunos da 12ª classe",
      image: "🎓",
    },
  ];

  const trips = [
    {
      destination: "Ilha de Moçambique",
      description: "Viagem de estudo sobre património histórico e cultural",
      subjects: ["História", "Geografia", "Cultura"],
    },
    {
      destination: "Parque Nacional da Gorongosa",
      description: "Estudo da biodiversidade e conservação ambiental",
      subjects: ["Biologia", "Ecologia", "Ciências Naturais"],
    },
    {
      destination: "Centro de Ciências de Maputo",
      description: "Experiências científicas interativas e planetário",
      subjects: ["Física", "Química", "Astronomia"],
    },
    {
      destination: "Museu Nacional de Arte",
      description: "Apreciação artística e cultural moçambicana",
      subjects: ["Artes", "História", "Cultura"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section
        className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/img31.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Título e descrição principal */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-blue-600">Vida</span>{" "}
              <span className="text-laranja1">Escolar</span>
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Muito mais que aulas! Descubra as atividades, eventos e
              experiências que enriquecem a jornada educacional dos nossos
              alunos.
            </p>
          </div>

          {/* Atividades Extracurriculares */}
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Atividades Extracurriculares
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300 bg-white/10 backdrop-blur-sm"
              >
                <CardHeader className="text-center text-white">
                  <activity.icon
                    className={`h-12 w-12 mx-auto mb-4 ${activity.color}`}
                  />
                  <CardTitle className="text-xl">{activity.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-white">
                    {activity.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Eventos Anuais 
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Eventos Anuais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="text-4xl text-center mb-4">{event.image}</div>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                    <div className="flex items-center space-x-1 text-blue-600">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm font-medium">{event.date}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{event.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Excursões Educativas 
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Excursões Educativas
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Aprendizagem além da sala de aula! Nossas excursões educativas
            proporcionam experiências únicas que complementam o currículo
            acadêmico.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {trips.map((trip, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-xl text-blue-600">
                    {trip.destination}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    {trip.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {trip.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Galeria de Fotos Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Momentos Especiais</h2>

          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Cada dia no Colégio Universo dos Sonhos é uma oportunidade para
            criar memórias inesquecíveis e desenvolver laços de amizade que
            duram para toda a vida.
          </p>

          {/* Galeria de 8 fotos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img1.jpg"
                alt="Momento 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img2.jpg"
                alt="Momento 2"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img3.jpg"
                alt="Momento 3"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img4.jpg"
                alt="Momento 4"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img5.jpg"
                alt="Momento 5"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img6.jpg"
                alt="Momento 6"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img7.jpg"
                alt="Momento 7"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="/img8.jpg"
                alt="Momento 8"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Botão 
    <Button
      variant="secondary"
      className="bg-white text-blue-600 hover:bg-blue-50"
    >
      Ver Galeria Completa
    </Button>
    */}
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            O Que Dizem Nossos Alunos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="pt-6">
                <p className="text-gray-700 italic mb-4">
                  "As atividades extracurriculares me ajudaram a descobrir minha
                  paixão pela música. Hoje toco na banda da escola!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div>
                    <div className="font-semibold">Ana Silva</div>
                    <div className="text-sm text-gray-600">10ª Classe</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="pt-6">
                <p className="text-gray-700 italic mb-4">
                  "O clube de ciências despertou meu interesse pela robótica.
                  Agora quero estudar engenharia!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">M</span>
                  </div>
                  <div>
                    <div className="font-semibold">Miguel Santos</div>
                    <div className="text-sm text-gray-600">11ª Classe</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100">
              <CardContent className="pt-6">
                <p className="text-gray-700 italic mb-4">
                  "As excursões educativas tornaram a aprendizagem muito mais
                  interessante. História nunca foi tão divertida!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-laranja1 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">L</span>
                  </div>
                  <div>
                    <div className="font-semibold">Lúcia Chaves</div>
                    <div className="text-sm text-gray-600">9ª Classe</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-laranja1">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Desperte o Potencial do Seu Filho
          </h2>
          <p className="text-lg text-white mb-8">
            No Colégio Universo dos Sonhos, cada aluno tem a oportunidade de
            explorar seus talentos e desenvolver novas habilidades em um
            ambiente acolhedor e estimulante.
          </p>
          {/* 
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
            Conheça Nossas Instalações
          </Button>
          */}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SchoolLife;
