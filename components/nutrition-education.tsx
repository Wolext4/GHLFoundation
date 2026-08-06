import Image from "next/image"
import { BookOpen, Droplet, Sun, ShieldCheck, Phone } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const pictureCards = [
  {
    src: "/community-nutrition-education-workshop.jpg",
    alt: "Community nutrition education workshop",
    caption: "Community nutrition education workshop",
  },
  {
    src: "/health-awareness-campaign-community-event.jpg",
    alt: "Health awareness campaign event",
    caption: "Health awareness campaign event",
  },
  {
    src: "/skills-training-workshop-people-learning.jpg",
    alt: "Skills training workshop participants",
    caption: "Skills training workshop participants",
  },
]

const references = [
  "Institute of Medicine. 2011.",
  "National Institute of Health, Calcium Fact Sheet.",
  "Nigeria Food Composition Table.",
  "West African Food Composition Table.",
  "USDA Food Data Central.",
]

export function NutritionEducation() {
  return (
    <section id="nutrition-education" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Nutrition Educational Material</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Calcium Essentials for Healthy Living
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            Practical guidance on calcium-rich foods, absorption, safety, and how to support a strong, healthy body.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6">
            <Card className="border-border hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6 text-primary">
                  <BookOpen className="h-6 w-6" />
                  <h3 className="text-xl font-semibold text-foreground">What is calcium?</h3>
                </div>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Calcium is a mineral the body needs to build and maintain strong bones and to carry out many important functions such as helping muscles move, nerve signals pass, and hormones balance. It also plays a role in the prevention of disease and inflammation of peak bone mass. Peak bone mass is the greatest amount of bone an individual can attain. Peak bone is attained in the years of life before 30 years.
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mt-4">
                  Calcium is the most abundant mineral in the body. Almost all calcium in the body is stored in bones and teeth, giving them structure and hardness.
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-border hover:border-secondary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4 text-secondary">
                    <ShieldCheck className="h-5 w-5" />
                    <h4 className="text-lg font-semibold text-foreground">Can calcium be harmful?</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    High levels of calcium in the blood and urine may cause poor muscle tone, poor kidney function, constipation, nausea, weight loss, extreme tiredness, frequent need to urinate, abnormal heart rhythms, and increased risk of heart disease. These symptoms are usually caused by an underlying health condition rather than solely by dietary calcium intake.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4 text-primary">
                    <Sun className="h-5 w-5" />
                    <h4 className="text-lg font-semibold text-foreground">Calcium absorption</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Exercise and vitamin D help the body absorb calcium more effectively. Exposure to early morning sunlight supports vitamin D production in the skin, which improves absorption. Age, caffeine, lack of exercise, and vitamin D deficiency can reduce how well calcium is absorbed.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Droplet className="h-5 w-5 text-primary" />
                  <CardTitle>Actual nutrition visuals</CardTitle>
                </div>
                <CardDescription>Images instead of text descriptions for nutrition education.</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {pictureCards.map((item) => (
                    <div key={item.src} className="overflow-hidden rounded-3xl border border-border bg-card">
                      <div className="relative h-48 w-full">
                        <Image src={item.src} alt={item.alt} fill className="object-cover" />
                      </div>
                      <div className="p-4 text-sm text-muted-foreground">{item.caption}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-secondary/50 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-secondary" />
                  <CardTitle>References & contact</CardTitle>
                </div>
                <CardDescription>Trusted sources and nutrition support information.</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">References</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    {references.map((reference) => (
                      <li key={reference}>{reference}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-muted p-4">
                  <p className="text-sm font-semibold text-foreground">Dr. Oluyemisi F. Folasire</p>
                  <p className="text-sm text-muted-foreground">Calcium Research Group, Department of Human Nutrition, University of Ibadan</p>
                  <p className="text-sm text-muted-foreground mt-3">+234 803 400 2041</p>
                  <p className="text-sm text-muted-foreground">+234 810 690 7303</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
