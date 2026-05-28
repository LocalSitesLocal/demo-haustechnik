'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

type ContactFormData = {
  name: string
  company: string
  phone: string
  email: string
  location: string
  message: string
  privacy: boolean
}

const initialFormData: ContactFormData = {
  name: '',
  company: '',
  phone: '',
  email: '',
  location: '',
  message: '',
  privacy: false,
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const updateField = (field: keyof ContactFormData, value: string | boolean) => {
    setIsSubmitted(false)
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo only: keep deterministic behavior without browser alerts.
    setIsSubmitted(true)
    setFormData(initialFormData)
  }

  return (
    <section id="kontakt" className="bg-light-bg py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent-blue font-semibold text-sm tracking-wide uppercase mb-3">
            Kontakt
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Jetzt Angebot anfragen
          </h2>
          <p className="text-muted-text text-lg max-w-2xl mx-auto text-pretty">
            Beschreiben Sie kurz Ihr Anliegen und wir melden uns zeitnah bei Ihnen.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Kontaktdaten
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-accent-blue" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Adresse</p>
                    <p className="text-muted-text text-sm">
                      Musterstraße 123<br />
                      97421 Schweinfurt
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-accent-blue" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Telefon</p>
                    <p className="text-muted-text text-sm">09721 123 456</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-accent-blue" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">E-Mail</p>
                    <p className="text-muted-text text-sm">info@mainwerk-demo.de</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-accent-blue" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Öffnungszeiten</p>
                    <p className="text-muted-text text-sm">
                      Mo–Fr: 07:30–17:00 Uhr<br />
                      Sa: nach Vereinbarung
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-border">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Max Mustermann"
                    required
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="bg-light-bg border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Firma (optional)</Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Firmenname"
                    value={formData.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    className="bg-light-bg border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="0171 1234567"
                    required
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="bg-light-bg border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="max@beispiel.de"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="bg-light-bg border-border"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="location">PLZ / Ort</Label>
                  <Input
                    id="location"
                    type="text"
                    placeholder="97421 Schweinfurt"
                    value={formData.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    className="bg-light-bg border-border"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="message">Ihre Nachricht *</Label>
                  <Textarea
                    id="message"
                    placeholder="Beschreiben Sie kurz Ihr Anliegen..."
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    className="bg-light-bg border-border resize-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="privacy"
                      checked={formData.privacy}
                      onCheckedChange={(checked) => updateField('privacy', checked === true)}
                      required
                    />
                    <Label htmlFor="privacy" className="text-sm text-muted-text leading-relaxed cursor-pointer">
                      Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu. *
                    </Label>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full sm:w-auto bg-accent-blue hover:bg-accent-blue-hover text-white px-8"
                    disabled={!formData.privacy}
                  >
                    Anfrage absenden
                  </Button>
                </div>
                {isSubmitted && (
                  <p className="sm:col-span-2 text-sm text-accent-blue">
                    Danke! Ihre Anfrage wurde als Demo erfolgreich erfasst.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
