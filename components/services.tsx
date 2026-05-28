import { Flame, Droplets, Zap, Wind, Bath, Wrench } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const services = [
  {
    icon: Flame,
    title: 'Heizungsbau',
    description: 'Installation und Modernisierung von Heizsystemen – von Gasheizung bis Fußbodenheizung.',
  },
  {
    icon: Droplets,
    title: 'Sanitär',
    description: 'Wasserinstallation, Rohrleitungsbau und sanitäre Anlagen für Neubau und Sanierung.',
  },
  {
    icon: Zap,
    title: 'Wärmepumpe',
    description: 'Energieeffiziente Wärmepumpensysteme für nachhaltiges Heizen und Kühlen.',
  },
  {
    icon: Wind,
    title: 'Klima & Lüftung',
    description: 'Klimaanlagen und kontrollierte Wohnraumlüftung für optimales Raumklima.',
  },
  {
    icon: Bath,
    title: 'Badmodernisierung',
    description: 'Komplette Badsanierung von der Planung bis zur schlüsselfertigen Übergabe.',
  },
  {
    icon: Wrench,
    title: 'Wartung & Service',
    description: 'Regelmäßige Wartung und schneller Reparaturservice für alle Anlagen.',
  },
]

export default function Services() {
  return (
    <section id="leistungen" className="bg-light-bg py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent-blue font-semibold text-sm tracking-wide uppercase mb-3">
            Unsere Leistungen
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Fachgerechte Lösungen für Ihr Zuhause
          </h2>
          <p className="text-muted-text text-lg max-w-2xl mx-auto text-pretty">
            Von der klassischen Heizungsanlage bis zur modernen Wärmepumpe – wir bieten das komplette Spektrum der Haustechnik.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group bg-white border-border hover:border-accent-blue/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/5 cursor-default"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent-blue/20 transition-colors">
                  <service.icon className="h-6 w-6 text-accent-blue" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-text leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
