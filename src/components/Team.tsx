import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import photoElle from "../assets/elle.jpeg";
import photoLui from "../assets/lui.jpeg";

export function Team() {
  const team = [
    {
      name: "Younes Nejjar",
      role: "DG du Cabinet PRO ACT Consulting - Business Executive Coach",
      image: photoLui
    },
    {
      name: "Meriem Britel",
      role: "Experte en Management de Transformation & Conduite du Changement",
      image: photoElle
    }
  ];

  return (
    <section id="team" className="py-20 bg-gradient-to-b from-background to-secondary/30 relative">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-accent/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-6 text-foreground">
            Notre équipe
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nos coachs et experts accompagnent vos transformations avec une solide expérience en management,
            organisation et développement des compétences.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow bg-card/80 backdrop-blur-sm border-border">
              <div className="relative inline-block mb-4">
                <div className="absolute inset-0 bg-secondary rounded-full scale-110 opacity-20"></div>
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover object-top relative z-10 shadow-md"
                />
              </div>
              <h3 className="mb-2 text-foreground">{member.name}</h3>
              <p className="text-primary">{member.role}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
