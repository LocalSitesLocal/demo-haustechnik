import { Phone, Users, FileText, Hammer, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    icon: Phone,
    title: 'Erstkontakt',
    description: 'Sie erreichen uns telefonisch oder per Formular.',
  },
  {
    icon: Users,
    title: 'Beratung',
    description: 'Gemeinsame Bestandsaufnahme vor Ort.',
  },
  {
    icon: FileText,
    title: 'Angebot',
    description: 'Transparentes und detailliertes Angebot.',
  },
  {
    icon: Hammer,
    title: 'Umsetzung',
    description: 'Fachgerechte Ausführung durch unser Team.',
  },
  {
    icon: CheckCircle2,
    title: 'Übergabe',
    description: 'Einweisung und saubere Abnahme.',
  },
]

export default function Process() {
  return (
    <section id="ablauf" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent-blue font-semibold text-sm tracking-wide uppercase mb-3">
            Unser Ablauf
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Von der Anfrage bis zur Übergabe
          </h2>
          <p className="text-muted-text text-lg max-w-2xl mx-auto text-pretty">
            Ein strukturierter Prozess für planbare Ergebnisse und zufriedene Kunden.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-blue/20 via-accent-blue/40 to-accent-blue/20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                {/* Step number and icon */}
                <div className="relative z-10 mb-4">
                  <div className="w-24 h-24 bg-navy rounded-2xl flex items-center justify-center shadow-lg shadow-navy/20">
                    <step.icon className="h-10 w-10 text-accent-cyan" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent-blue rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-text text-sm leading-relaxed max-w-[200px]">
                  {step.description}
                </p>

                {/* Arrow for mobile/tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden mt-6 text-accent-blue/40">
                    <svg className="w-6 h-6 rotate-90 sm:rotate-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
