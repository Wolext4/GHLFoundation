import { Heart, Lightbulb, Users, Megaphone } from "lucide-react"

export function Overview() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Gateway to Healthy Living Foundation (GHLFoundation) is a registered non-profit organization dedicated to
            improving health and wellbeing through nutrition education, research, and skill empowerment across Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[
            {
              icon: Heart,
              title: "Nutrition",
              description: "Education & support for vulnerable groups",
            },
            {
              icon: Lightbulb,
              title: "Research",
              description: "Innovation & consultancy services",
            },
            {
              icon: Users,
              title: "Capacity Building",
              description: "Skills & empowerment programs",
            },
            {
              icon: Megaphone,
              title: "Advocacy",
              description: "Training & awareness campaigns",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
