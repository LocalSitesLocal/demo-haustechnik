'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navItems = [
  { name: 'Leistungen', href: '#leistungen' },
  { name: 'Ablauf', href: '#ablauf' },
  { name: 'Projekte', href: '#projekte' },
  { name: 'Über uns', href: '#ueber-uns' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Kontakt', href: '#kontakt' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-sm border-b border-white/10">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">MW</span>
              </div>
              <span className="text-white font-semibold text-lg hidden sm:block">
                MainWerk Haustechnik
              </span>
              <span className="text-white font-semibold text-lg sm:hidden">
                MainWerk
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-white/80 hover:text-white transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Link href="tel:+4997211234567" className="hidden md:flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm">
              <Phone className="h-4 w-4" />
              <span>09721 123 456</span>
            </Link>
            <Button asChild className="bg-accent-blue hover:bg-accent-blue-hover text-white hidden sm:inline-flex">
              <Link href="#kontakt">Angebot anfragen</Link>
            </Button>
            
            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span className="sr-only">Menü öffnen</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/80 hover:text-white py-2 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button asChild className="bg-accent-blue hover:bg-accent-blue-hover text-white mt-4 w-full">
                <Link href="#kontakt" onClick={() => setMobileMenuOpen(false)}>
                  Angebot anfragen
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
