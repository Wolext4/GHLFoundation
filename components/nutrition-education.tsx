import Image from "next/image"

const pictureCards = [
  {
    src: "/WhatsApp Image 2026-08-06 at 12.25.08 PM.jpeg",
    alt: "Nutrition brochure image 1",
  },
  {
    src: "/WhatsApp Image 2026-08-06 at 12.25.45 PM.jpeg",
    alt: "Nutrition brochure image 2",
  },
]

export function NutritionEducation() {
  return (
    <section id="nutrition-education" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Nutrition Educational Material</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Calcium Essentials</h2>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-muted-foreground">
            Browse our educational brochure images for clean, easy-to-read calcium guidance that supports healthy living.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {pictureCards.map((item, index) => (
            <div key={item.src} className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="relative h-[420px] w-full">
                <Image src={item.src} alt={item.alt} fill className="object-cover" />
              </div>
              <div className="px-6 py-5">
                <h3 className="text-lg font-semibold text-foreground">Brochure page {index + 1}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  A clean visual presentation of calcium benefits, food sources, and practical health tips.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
