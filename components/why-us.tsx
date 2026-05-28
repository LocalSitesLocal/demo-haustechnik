import { CheckCircle, Sparkles, MapPin, Phone, Lightbulb } from 'lucide-react'

const reasons = [
  {
    icon: CheckCircle,
    title: 'Fachgerecht',
    description: 'Qualifizierte Arbeit nach aktuellen Standards und Vorschriften.',
  },
  {
    icon: Sparkles,
    title: 'Sauber',
    description: 'Ordentliche Baustelle und saubere Übergabe sind selbstverständlich.',
  },
  {
    icon: MapPin,
    title: 'Regional',
    description: 'Kurze Wege in der Region Schweinfurt, Würzburg und Franken.',
  },
  {
    icon: Phone,
    title: 'Direkt erreichbar',
    description: 'Persönlicher Ansprechpartner ohne lange Warteschleifen.',
  },
  {
    icon: Lightbulb,
    title: 'Lösungsorientiert',
    description: 'Pragmatische Lösungen statt Probleme – wir denken mit.',
  },
]

export default function WhyUs() {
  return (
    <section id="ueber-uns" className="bg-navy py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent-cyan font-semibold text-sm tracking-wide uppercase mb-3">
            Warum MainWerk
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-balance">
            Was uns auszeichnet
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto text-pretty">
            Wir setzen auf Qualität, Zuverlässigkeit und persönlichen Service.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((reason) => (
            <div 
              key={reason.title} 
              className="group text-center p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent-blue/30 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-accent-blue/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-blue/30 transition-colors">
                <reason.icon className="h-7 w-7 text-accent-cyan" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {reason.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
