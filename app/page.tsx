'use client'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import PainSolution from '@/components/PainSolution'
import Benefits from '@/components/Benefits'
import ValueStack from '@/components/ValueStack'
import Pricing from '@/components/Pricing'
import Guarantee from '@/components/Guarantee'
import SocialProof from '@/components/SocialProof'
import FAQ from '@/components/FAQ'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import MobileCTA from '@/components/MobileCTA'

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />
      <Hero />
      <PainSolution />
      <Benefits />
      <ValueStack />
      <Pricing />
      <Guarantee />
      <SocialProof />
      <FAQ />
      <FinalCTA />
      <Footer />
      <MobileCTA />
    </main>
  )
}
