import { Apple, FlaskConical, GraduationCap, Megaphone } from "lucide-react"

export function Objectives() {
  const objectives = [
    {
      icon: Apple,
      title: "Nutrition Education & Support to Vulnerable Groups",
      description: "Provide nutritional awareness and resources to improve public health across communities.",
    },
    {
      icon: FlaskConical,
      title: "Research, Innovation & Consultancy",
      description: "Conduct research projects and offer consultancy in nutrition and public health sectors.",
    },
    {
      icon: GraduationCap,
      title: "Capacity Building & Skill Impaction",
      description: "Equip individuals and communities with practical skills for self-reliance and growth.",
    },
    {
      icon: Megaphone,
      title: "Advocacy and Training",
      description: "Promote health advocacy and organize training for sustainable living practices.",
    },
  ]

  return (
    <section id="objectives" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Objectives
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Four pillars driving our mission to create healthier, empowered communities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {objectives.map((objective, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <objective.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3 text-balance">
                    {objective.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{objective.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
