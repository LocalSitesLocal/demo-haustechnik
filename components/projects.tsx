import { Bath, Zap, Flame, Building2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const projects = [
  {
    icon: Bath,
    title: 'Badmodernisierung',
    category: 'Privathaushalt',
    description: 'Komplettumbau eines Badezimmers mit bodengleicher Dusche und moderner Sanitärausstattung.',
    tags: ['Sanitär', 'Fliesen', 'Beleuchtung'],
  },
  {
    icon: Zap,
    title: 'Wärmepumpe',
    category: 'Einfamilienhaus',
    description: 'Installation einer Luft-Wasser-Wärmepumpe inklusive Fußbodenheizung im Bestand.',
    tags: ['Wärmepumpe', 'Heizung', 'Förderung'],
  },
  {
    icon: Flame,
    title: 'Heizungsmodernisierung',
    category: 'Mehrfamilienhaus',
    description: 'Austausch der alten Ölheizung gegen eine moderne Gas-Brennwerttherme mit Solarthermie.',
    tags: ['Heizung', 'Solar', 'Effizienz'],
  },
  {
    icon: Building2,
    title: 'Lüftung Gewerbe',
    category: 'Gewerbeobjekt',
    description: 'Planung und Installation einer zentralen Lüftungsanlage für Bürogebäude.',
    tags: ['Lüftung', 'Gewerbe', 'Klima'],
  },
]

export default function Projects() {
  return (
    <section id="projekte" className="bg-light-bg py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent-blue font-semibold text-sm tracking-wide uppercase mb-3">
            Beispielhafte Anwendungsfälle
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Typische Projekte aus unserem Alltag
          </h2>
          <p className="text-muted-text text-lg max-w-2xl mx-auto text-pretty">
            Diese Beispiele zeigen, welche Projekte wir regelmäßig umsetzen.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card 
              key={project.title} 
              className="group bg-white border-border hover:border-accent-blue/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/5 overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Project image placeholder */}
                <div className="relative h-48 bg-navy flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `
                        linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '30px 30px'
                    }} />
                  </div>
                  <project.icon className="h-16 w-16 text-accent-cyan relative z-10" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-text leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="inline-flex items-center rounded-full bg-accent-blue/10 px-3 py-1 text-xs font-medium text-accent-blue"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-muted-text mt-8">
          * Diese Beispiele dienen der Veranschaulichung typischer Projektarten.
        </p>
      </div>
    </section>
  )
}
