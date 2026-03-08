import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Solutions } from "@/components/landing/solutions"
import { Differentials } from "@/components/landing/differentials"
import { Stats } from "@/components/landing/stats"
import { Clients } from "@/components/landing/clients"
import { ContactForm } from "@/components/landing/contact-form"
import { About } from "@/components/landing/about"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Solutions />
      <Differentials />
      <Stats />
      <Clients />
      <ContactForm />
      <About />
      <Footer />
    </main>
  )
}
