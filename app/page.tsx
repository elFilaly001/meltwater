import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { LogoStrip } from "@/components/logo-strip"
import { ValueProposition } from "@/components/value-proposition"
import { AIFeatureCard } from "@/components/ai-feature-card"
import { ProductSuite } from "@/components/product-suite"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <LogoStrip />
      <ValueProposition />
      <AIFeatureCard />
      <ProductSuite />
    </main>
  )
}
