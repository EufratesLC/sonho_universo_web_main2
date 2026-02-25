import {
  BookOpen,
  Globe,
  Calculator,
  Microscope,
  Palette,
  Music,
  Trophy,
  Languages,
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

const Curriculum = () => {
  const primarySubjects = [
    {
      icon: BookOpen,
      name: "Português",
      description: "Desenvolvimento da linguagem e comunicação",
    },
    {
      icon: Calculator,
      name: "Matemática",
      description: "Fundamentos do raciocínio lógico",
    },
    {
      icon: Globe,
      name: "Conhecimento do Mundo",
      description: "História, geografia e ciências naturais",
    },
    {
      icon: Languages,
      name: "Inglês",
      description: "Introdução ao idioma internacional",
    },
    {
      icon: Palette,
      name: "Educação Artística",
      description: "Desenvolvimento da criatividade",
    },
    {
      icon: Trophy,
      name: "Educação Física",
      description: "Desenvolvimento motor e trabalho em equipe",
    },
  ];

  const secondarySubjects = [
    {
      icon: BookOpen,
      name: "Português",
      description: "Literatura e comunicação avançada",
    },
    {
      icon: Calculator,
      name: "Matemática",
      description: "Álgebra, geometria e cálculo",
    },
    {
      icon: Microscope,
      name: "Ciências Naturais",
      description: "Física, química e biologia",
    },
    {
      icon: Globe,
      name: "História e Geografia",
      description: "Compreensão do mundo e suas transformações",
    },
    {
      icon: Languages,
      name: "Inglês",
      description: "Fluência e preparação internacional",
    },
    {
      icon: Languages,
      name: "Francês",
      description: "Terceiro idioma opcional",
    },
  ];

  const languages = [
    {
      name: "Português",
      level: "Língua materna",
      description: "Base sólida em gramática, literatura e comunicação",
    },
    {
      name: "Inglês",
      level: "Fluência avançada",
      description: "Preparação para certificações internacionais",
    },
    {
      name: "Francês",
      level: "Intermediário",
      description: "Terceiro idioma para ampliar horizontes culturais",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section
        className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/img16.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-blue-400">Currículo</span>{" "}
            <span className="text-laranja1">Acadêmico</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Um programa educacional completo e equilibrado, baseado em valores,
            criatividade, pensamento crítico e formação global para preparar
            nossos alunos para o futuro.
          </p>
        </div>

        {/* Abordagem Pedagógica dentro da mesma seção */}
        <div className="max-w-7xl mx-auto mt-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            {/*Nossa Abordagem Pedagógica*/}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center bg-white/10 backdrop-blur-sm">
              <CardHeader>
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <CardTitle className="text-white">Baseada em Valores</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white">
                  Formação ética e moral como fundamento de toda aprendizagem
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/10 backdrop-blur-sm">
              <CardHeader>
                <Palette className="h-12 w-12 mx-auto mb-4 text-green-600" />
                <CardTitle className="text-white">Criatividade</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white">
                  Estímulo à inovação e expressão artística em todas as
                  disciplinas
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/10 backdrop-blur-sm">
              <CardHeader>
                <Microscope className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <CardTitle className="text-white">Pensamento Crítico</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white">
                  Desenvolvimento da capacidade de análise e resolução de
                  problemas
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/10 backdrop-blur-sm">
              <CardHeader>
                <Globe className="h-12 w-12 mx-auto mb-4 text-laranja1" />
                <CardTitle className="text-white">Formação Global</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white">
                  Preparação para um mundo interconectado e multicultural
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ensino Primário */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Ensino Primário (1ª à 7ª Classe)
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-gray-600 mb-6 text-lg">
                No ensino primário, focamos no desenvolvimento das competências
                fundamentais, criando uma base sólida para a continuidade dos
                estudos. Nossa metodologia lúdica e interativa torna a
                aprendizagem prazerosa e significativa.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Turmas pequenas para atenção individualizada</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Metodologias ativas e participativas</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Integração de tecnologia educacional</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Avaliação contínua e formativa</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {primarySubjects.map((subject, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <subject.icon className="h-8 w-8 text-blue-600 mb-2" />
                    <CardTitle className="text-lg">{subject.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {subject.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ensino Secundário */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Ensino Secundário (8ª à 12ª Classe)
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-gray-600 mb-6 text-lg">
                O ensino secundário prepara nossos alunos para o ensino superior
                e para a vida profissional, desenvolvendo competências avançadas
                em todas as áreas do conhecimento e estimulando o pensamento
                crítico e a capacidade de liderança.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Preparação para exames nacionais e internacionais</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Orientação vocacional e profissional</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Projetos de investigação científica</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Intercâmbios e parcerias internacionais</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {secondarySubjects.map((subject, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <subject.icon className="h-8 w-8 text-green-600 mb-2" />
                    <CardTitle className="text-lg">{subject.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {subject.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Actividades Extracurriculares */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 mb-12 text-center">
            Atividades Extracurriculares
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white/80 hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <BookOpen className="h-10 w-10 mx-auto mb-3 text-blue-600" />
                <CardTitle className="text-lg text-blue-900">
                  Caligrafia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700">
                  Aperfeiçoamento da escrita e desenvolvimento da coordenação
                  motora.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-white/80 hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <Microscope className="h-10 w-10 mx-auto mb-3 text-green-600" />
                <CardTitle className="text-lg text-blue-900">
                  Estudo Orientado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700">
                  Apoio personalizado para reforço escolar e organização dos
                  estudos.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-white/80 hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <BookOpen className="h-10 w-10 mx-auto mb-3 text-laranja1" />
                <CardTitle className="text-lg text-blue-900">
                  Leitura e Escrita
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700">
                  Incentivo à leitura e produção textual para ampliar o
                  repertório dos alunos.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Actividades Opcionais */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Atividades Opcionais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white hover:shadow-md transition-shadow text-center">
              <CardHeader>
                <BookOpen className="h-10 w-10 mx-auto mb-3 text-yellow-400" />
                <CardTitle className="text-lg text-blue-900">
                  Madrassa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700">
                  Ensino de valores, cultura e princípios islâmicos.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-white hover:shadow-md transition-shadow text-center">
              <CardHeader>
                <Trophy className="h-10 w-10 mx-auto mb-3 text-green-500" />
                <CardTitle className="text-lg text-blue-900">Xadrez</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700">
                  Desenvolvimento do raciocínio lógico e estratégico.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-white hover:shadow-md transition-shadow text-center">
              <CardHeader>
                <Trophy className="h-10 w-10 mx-auto mb-3 text-red-400" />
                <CardTitle className="text-lg text-blue-900">
                  Tae-Kwon-Do
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700">
                  Arte marcial para disciplina, autoconfiança e saúde física.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Idiomas */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Educação Multilíngue
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {languages.map((lang, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white"
              >
                <CardHeader>
                  <Languages className="h-12 w-12 text-laranja2" />
                  <CardTitle className="text-xl">{lang.name}</CardTitle>
                  <CardDescription className="text-blue-100">
                    {lang.level}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-blue-100">{lang.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-laranja1">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Educação de Excelência para o Seu Filho
          </h2>
          <p className="text-lg text-white mb-8">
            Proporcionamos um currículo completo e equilibrado que prepara
            nossos alunos para os desafios do futuro, mantendo sempre o foco no
            desenvolvimento integral.
          </p>
          {/**
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Agende uma Visita às Nossas Instalações
          </Button>
          */}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Curriculum;
