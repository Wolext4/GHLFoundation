import Image from "next/image"

const pictureCards = [
  {
    src: "/community-nutrition-education-workshop.jpg",
    alt: "Community nutrition education workshop",
  },
  {
    src: "/health-awareness-campaign-community-event.jpg",
    alt: "Health awareness campaign event",
  },
  {
    src: "/skills-training-workshop-people-learning.jpg",
    alt: "Skills training workshop participants",
  },
]

export function NutritionEducation() {
  return (
    <section id="nutrition-education" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {pictureCards.map((item) => (
            <div key={item.src} className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="relative h-[420px] w-full">
                <Image src={item.src} alt={item.alt} fill className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
