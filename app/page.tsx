import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { QuickStart } from "@/components/quick-start"
import { CTA } from "@/components/cta"

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Features />
      <QuickStart />
      <CTA />
    </main>
  )
}
