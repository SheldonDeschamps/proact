import { Card } from "./ui/card";

export function About() {
  const dnaItems = [
    {
      title: "Notre mission",
      description:
        "En plaçant l'humain et l'agilité au cœur des organisations, nous permettons à nos clients de vivre toute transformation organisationnelle et technologique dans le bien-être et la résilience."
    },
    {
      title: "Notre vocation",
      description: "Accompagnateur du changement dans le bien-être et la performance."
    },
    {
      title: "Notre vision",
      description: "PRO ACT, l'un des acteurs majeurs dans la transformation des organisations."
    }
  ];

  const values = [
    {
      title: "Proximité client",
      description:
        "Nous nous alignons à la culture de la structure et co-construisons des solutions sur mesure avec vos équipes."
    },
    {
      title: "Diversité",
      description:
        "Nous valorisons la diversité de pensée, d'expérience et de milieux pour nourrir la créativité et l'émergence d'idées nouvelles."
    },
    {
      title: "L'art d'innovation",
      description:
        "Nous croyons au potentiel individuel et à l'innovation collective, avec une démarche systémique et collaborative qui catalyse le changement."
    }
  ];

  return (
    <section id="about" className="py-16 bg-background relative">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-secondary/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-6 text-foreground">Notre ADN</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Notre ADN s'articule autour d'une mission claire, d'une vocation affirmée et d'une vision ambitieuse
            de la transformation des organisations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {dnaItems.map((item, index) => (
            <Card
              key={index}
              className="p-6 text-left hover:shadow-lg transition-shadow bg-gradient-to-b from-card to-secondary/20 border-border"
            >
              <h3 className="mb-3 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl lg:text-3xl text-foreground">Nos valeurs</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-6 text-left hover:shadow-lg transition-shadow bg-card/80 backdrop-blur-sm border-border"
              >
                <h4 className="mb-3 text-foreground">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
}
