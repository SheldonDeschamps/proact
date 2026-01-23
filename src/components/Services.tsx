import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Services() {
  const services = [
    {
      title: "Démarche systémique",
      description:
        "Une approche stratégique, tactique et engagée qui relie les acteurs, les enjeux et les dynamiques humaines.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop",
      features: [
        "Vision globale de la structure",
        "Interactions au cœur du changement",
        "Alignement stratégie et action",
        "Clarté des objectifs"
      ]
    },
    {
      title: "Relations comme levier",
      description:
        "Nous utilisons la qualité des relations comme moteur de transformation et catalyseur d'engagement.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop",
      features: [
        "Co-construction avec les équipes",
        "Renforcement de la coopération",
        "Climat de confiance durable",
        "Intelligence collective activée"
      ]
    },
    {
      title: "Action concrète & impact",
      description:
        "Nous intervenons aux côtés du client pour produire le changement de manière pragmatique et mesurable.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
      features: [
        "Réduction des résistances",
        "Accompagnement terrain",
        "Focus sur le comment",
        "Résultats visibles et durables"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-secondary to-accent relative">
      {/* Background decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full"></div>
        <div className="absolute top-40 right-20 w-20 h-20 bg-secondary rounded-full"></div>
        <div className="absolute bottom-20 left-1/3 w-16 h-16 bg-accent rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-6 text-foreground">
            Notre fonctionnement
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Une démarche systémique et relationnelle, ancrée dans l'action, pour des transformations
            durables et mesurables.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow bg-card/80 backdrop-blur-sm">
              <ImageWithFallback
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <svg className="w-4 h-4 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full">
                  En savoir plus
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
