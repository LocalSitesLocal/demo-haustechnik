import Header from '@/components/header'
import Hero from '@/components/hero'
import TrustStrip from '@/components/trust-strip'
import Services from '@/components/services'
import Process from '@/components/process'
import Projects from '@/components/projects'
import WhyUs from '@/components/why-us'
import FAQ from '@/components/faq'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Process />
        <Projects />
        <WhyUs />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
