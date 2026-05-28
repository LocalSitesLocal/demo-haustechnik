import { MapPin, Sparkles, MessageCircle, Cpu } from 'lucide-react'

const trustItems = [
  {
    icon: MapPin,
    label: 'Regionale Nähe',
  },
  {
    icon: Sparkles,
    label: 'Saubere Ausführung',
  },
  {
    icon: MessageCircle,
    label: 'Direkter Kontakt',
  },
  {
    icon: Cpu,
    label: 'Moderne Technik',
  },
]

export default function TrustStrip() {
  return (
    <section className="bg-steel py-6 border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {trustItems.map((item) => (
            <div key={item.label} className="flex items-center justify-center gap-3">
              <item.icon className="h-5 w-5 text-accent-cyan flex-shrink-0" />
              <span className="text-white/90 text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
