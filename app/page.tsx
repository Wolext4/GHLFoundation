import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Overview } from "@/components/overview"
import { About } from "@/components/about"
import { Objectives } from "@/components/objectives"
import { NutritionEducation } from "@/components/nutrition-education"
import { Programs } from "@/components/programs"
import { Highlights2024 } from "@/components/highlights-2024"
import { GetInvolved } from "@/components/get-involved"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Overview />
      <About />
      <Objectives />
      <NutritionEducation />
      <Programs />
      <Highlights2024 />
      <GetInvolved />
      <Contact />
      <Footer />
    </main>
  )
}
