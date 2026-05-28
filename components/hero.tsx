import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Phone, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-navy pt-16 overflow-hidden">
      {/* Technical background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent-cyan/20 rounded-full blur-3xl" />
      </div>

      {/* Demo badge */}
      <div className="absolute top-20 right-4 sm:top-24 sm:right-8 z-10">
        <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/60 ring-1 ring-inset ring-white/20">
          Demo-Projekt / Website-Vorschau
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl">
          {/* Region badge */}
          <div className="mb-6 animate-fade-in">
            <span className="inline-flex items-center rounded-full bg-accent-blue/20 px-4 py-1.5 text-sm font-medium text-accent-cyan ring-1 ring-inset ring-accent-blue/30">
              Schweinfurt · Würzburg · Franken
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6 animate-fade-in-up text-balance">
            Moderne Haustechnik für Heizung, Sanitär und Klima
          </h1>

          {/* Subline */}
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl animate-fade-in-up animation-delay-100 text-pretty">
            Fachgerechte Lösungen für Heizungsbau, Badmodernisierung, Klima, Lüftung und Wärmepumpen – klar geplant und sauber umgesetzt.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-200">
            <Button asChild size="lg" className="bg-accent-blue hover:bg-accent-blue-hover text-white text-base px-8 py-6">
              <Link href="#kontakt" className="flex items-center gap-2">
                Angebot anfragen
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 text-base px-8 py-6">
              <Link href="tel:+4997211234567" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Direkt anrufen
              </Link>
            </Button>
          </div>
        </div>

        {/* Visual element - technical illustration */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px]">
          <div className="relative w-full h-full">
            {/* Abstract technical shapes */}
            <div className="absolute top-1/4 right-1/4 w-32 h-32 border-2 border-accent-blue/30 rounded-lg rotate-12" />
            <div className="absolute top-1/3 right-1/3 w-48 h-48 border border-accent-cyan/20 rounded-full" />
            <div className="absolute bottom-1/4 right-1/5 w-24 h-24 bg-accent-blue/10 rounded-lg -rotate-12" />
            <div className="absolute top-1/2 right-1/2 w-16 h-16 bg-accent-cyan/20 rounded-full" />
            
            {/* Connecting lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500">
              <line x1="100" y1="150" x2="300" y2="250" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="1" />
              <line x1="200" y1="100" x2="350" y2="300" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" />
              <line x1="150" y1="350" x2="400" y2="200" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
