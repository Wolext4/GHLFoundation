import { Calendar, Users, Heart, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function Highlights2024() {
  const highlights = [
    {
      icon: Heart,
      title: "Eruwa Ruth's Medical & Food Outreach",
      description: "Participated in community health outreach providing medical support and nutritional assistance.",
    },
    {
      icon: Users,
      title: "500+ Deworming Tablets Distributed",
      description: "Distributed deworming tablets and multiple micronutrient supplements to pregnant women.",
    },
    {
      icon: Award,
      title: "Primary Health Centre Donations",
      description: "Made donations to Primary Health Centres and local churches across Oyo State.",
    },
    {
      icon: Calendar,
      title: "Rotary Club Partnership",
      description: "Supported Rotary Club of Ibadan Jericho outreach and Oyo State MIYCN training.",
    },
    {
      icon: Users,
      title: "Eruwa Ruth Community Support Association",
      description: "Partnership with Eruwa Ruth Community Support Association for community health initiatives.",
    },
  ]

  return (
    <section id="highlights" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            2024 Highlights
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            GHLFoundation Activities in 2024 – Year in Review
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <Card className="border-border bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="p-8 md:p-10">
              <p className="text-base md:text-lg text-foreground leading-relaxed text-pretty">
                In 2024, GHLFoundation participated in several community outreach programs aimed at improving nutrition
                and public health. Highlights include participation in the Eruwa Ruth's Medical and Food Outreach,
                distribution of over 500 deworming tablets and multiple micronutrient supplements to pregnant women, and
                donations to Primary Health Centres and local churches across Oyo State.
              </p>
              <p className="text-base md:text-lg text-foreground leading-relaxed mt-4 text-pretty">
                GHLFoundation also supported the Rotary Club of Ibadan Jericho outreach and contributed supplements
                during the Oyo State MIYCN training. Overall, more than 1,000 beneficiaries were reached through
                GHLFoundation's 2024 health and nutrition activities.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {highlights.map((highlight, index) => (
            <Card
              key={index}
              className="group border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <highlight.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2 text-balance">{highlight.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary">
            <Award className="h-6 w-6 text-primary-foreground" />
            <p className="text-lg font-semibold text-primary-foreground">1,000+ Beneficiaries Reached in 2024</p>
          </div>
        </div>
      </div>
    </section>
  )
}
