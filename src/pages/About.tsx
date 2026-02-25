import { Target, Eye, Heart, Users, Award, BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Valores Humanos",
      description:
        "Promovemos o respeito, a solidariedade e a ética em todas as nossas ações.",
    },
    {
      icon: BookOpen,
      title: "Excelência Acadêmica",
      description:
        "Buscamos constantemente a qualidade no ensino e aprendizagem.",
    },
    {
      icon: Users,
      title: "Comunidade",
      description:
        "Construímos relações sólidas entre alunos, famílias e educadores.",
    },
    {
      icon: Award,
      title: "Inovação",
      description: "Utilizamos metodologias modernas e tecnologia educacional.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section
  className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
  style={{
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/img2.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        <span className="text-blue-600">Sobre o Colégio</span>{" "}
        <span className="text-laranja1">Universo dos Sonhos</span>
      </h1>
      <p className="text-xl text-gray-100 max-w-3xl mx-auto">
        Uma instituição dedicada à formação integral de cidadãos conscientes, criativos
        e preparados para os desafios do século XXI.
      </p>
    </div>

    {/* Missão, Visão e Compromisso */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Card className="text-center bg-white/10 backdrop-blur-none text-white">
        <CardHeader>
          <Target className="h-12 w-12 mx-auto mb-4" />
          <CardTitle className="text-2xl">Missão</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Proporcionar uma educação de excelência, baseada em valores humanos,
            criatividade, pensamento crítico e formação global, preparando nossos
            alunos para serem protagonistas de um futuro melhor.
          </p>
        </CardContent>
      </Card>

      <Card className="text-center bg-white/10 backdrop-blur-none text-white">
        <CardHeader>
          <Eye className="h-12 w-12 mx-auto mb-4 text-white" />
          <CardTitle className="text-2xl">Visão</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Ser reconhecida como a principal instituição de ensino de Moçambique,
            formando gerações de líderes éticos, inovadores e comprometidos com o
            desenvolvimento sustentável do país.
          </p>
        </CardContent>
      </Card>

      <Card className="text-center bg-white/10 backdrop-blur-none text-white">
        <CardHeader>
          <Heart className="h-12 w-12 mx-auto mb-4" />
          <CardTitle className="text-2xl">Compromisso</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Comprometemo-nos a criar um ambiente acolhedor, inclusivo e estimulante,
            onde cada aluno possa desenvolver todo o seu potencial acadêmico, social e
            emocional.
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
</section>


      {/* Nossa História */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Nossa História
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fundado em 2004, o Colégio Universo dos Sonhos nasceu do sonho
                  de proporcionar uma educação de qualidade internacional em
                  Moçambique. Começamos com apenas 50 alunos e hoje somos
                  orgulhosamente o lar de mais de 500 estudantes.
                </p>
                <p>
                  Ao longo dos anos, temos sido pioneiros na implementação de
                  metodologias inovadoras, sempre mantendo o foco no
                  desenvolvimento integral de nossos alunos. Nossa abordagem
                  pedagógica combina rigor acadêmico com valores humanos
                  fundamentais.
                </p>
                <p>
                  Hoje, nossos ex-alunos estão espalhados pelo mundo, nas
                  melhores universidades e ocupando posições de liderança em
                  diversas áreas, sempre carregando consigo os valores e
                  conhecimentos adquiridos em nossa escola.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    20+
                  </div>
                  <div className="text-gray-700">Anos de Excelência</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    500+
                  </div>
                  <div className="text-gray-700">Alunos Formados</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    50+
                  </div>
                  <div className="text-gray-700">Educadores Qualificados</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    15
                  </div>
                  <div className="text-gray-700">Prêmios Recebidos</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Nossos Valores
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <value.icon className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mensagem da Direção */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Mensagem da Direção</h2>
          <blockquote className="text-lg italic mb-6">
            "Acreditamos que cada criança carrega dentro de si um universo de
            possibilidades. Nossa missão é nutrir esses sonhos, proporcionando
            as ferramentas necessárias para que cada aluno possa voar alto e
            alcançar suas aspirações mais ambiciosas."
          </blockquote>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-16 h-16 bg-laranja2 rounded-full flex items-center justify-center">
              <Users className="h-8 w-8 text-blue-800" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Dra. Maria Silva</div>
              <div className="text-blue-200">Diretora Geral</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
