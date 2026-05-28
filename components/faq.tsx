'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'In welchen Regionen sind Sie tätig?',
    answer: 'Wir sind hauptsächlich in der Region Schweinfurt, Würzburg und ganz Franken tätig. Bei größeren Projekten sind wir auch darüber hinaus flexibel.',
  },
  {
    question: 'Wie schnell können Sie einen Termin anbieten?',
    answer: 'Je nach Auslastung können wir in der Regel innerhalb weniger Tage einen Beratungstermin anbieten. Bei Notfällen versuchen wir, schnellstmöglich zu helfen.',
  },
  {
    question: 'Bieten Sie auch Wartungsverträge an?',
    answer: 'Ja, wir bieten individuelle Wartungsverträge für Heizungsanlagen, Wärmepumpen und Klimageräte an. So stellen Sie den zuverlässigen Betrieb Ihrer Anlagen sicher.',
  },
  {
    question: 'Welche Zahlungsmöglichkeiten gibt es?',
    answer: 'Wir akzeptieren Überweisung und bei größeren Projekten auch Ratenzahlung nach Vereinbarung. Die genauen Konditionen besprechen wir gerne persönlich.',
  },
  {
    question: 'Unterstützen Sie bei Fördermittelanträgen?',
    answer: 'Wir beraten Sie gerne zu möglichen Förderprogrammen, etwa für Wärmepumpen oder energetische Sanierungen, und unterstützen bei der Zusammenstellung der benötigten Unterlagen.',
  },
  {
    question: 'Wie läuft eine Badmodernisierung ab?',
    answer: 'Nach einer Bestandsaufnahme vor Ort erstellen wir ein detailliertes Angebot. Die Umsetzung erfolgt koordiniert durch unser Team – von der Demontage bis zur schlüsselfertigen Übergabe.',
  },
  {
    question: 'Arbeiten Sie auch mit Architekten und Bauträgern zusammen?',
    answer: 'Ja, wir arbeiten regelmäßig mit Architekten, Planern und Bauträgern zusammen und übernehmen die Haustechnik bei Neubauprojekten oder größeren Sanierungen.',
  },
  {
    question: 'Was kostet ein erstes Beratungsgespräch?',
    answer: 'Ein erstes Beratungsgespräch ist bei uns in der Regel kostenfrei. Wir besprechen Ihre Anforderungen und geben eine erste Einschätzung.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent-blue font-semibold text-sm tracking-wide uppercase mb-3">
            Häufige Fragen
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Antworten auf Ihre Fragen
          </h2>
          <p className="text-muted-text text-lg max-w-2xl mx-auto text-pretty">
            Hier finden Sie Antworten auf die häufigsten Fragen zu unseren Leistungen.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-muted/50 transition-colors"
              >
                <span className="font-medium text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={cn(
                    "h-5 w-5 text-muted-text flex-shrink-0 transition-transform duration-200",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>
              <div 
                className={cn(
                  "overflow-hidden transition-all duration-200",
                  openIndex === index ? "max-h-96" : "max-h-0"
                )}
              >
                <div className="p-5 pt-0 text-muted-text leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
