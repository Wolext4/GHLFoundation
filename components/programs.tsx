import { Calendar, Users, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function Programs() {
  const programs = [
    {
      title: "Community Nutrition Drive",
      description:
        "Bringing nutritional education and healthy food resources directly to underserved communities across Nigeria.",
      icon: Heart,
      date: "Ongoing Program",
      image: "/community-nutrition-education-workshop.jpg",
    },
    {
      title: "Skill Empowerment Workshop",
      description:
        "Hands-on training programs that equip individuals with practical skills for sustainable livelihoods and self-reliance.",
      icon: Users,
      date: "Quarterly Sessions",
      image: "/skills-training-workshop-people-learning.jpg",
    },
    {
      title: "Healthy Living Awareness Campaign",
      description:
        "Public awareness initiatives promoting preventive health practices and nutrition education for all age groups.",
      icon: Calendar,
      date: "Monthly Events",
      image: "/health-awareness-campaign-community-event.jpg",
    },
  ]

  return (
    <section id="programs" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Programs & Projects
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Making a real difference through targeted initiatives and community engagement
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={program.image || "/placeholder.svg"}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                  <program.icon className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{program.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 text-balance">{program.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{program.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
