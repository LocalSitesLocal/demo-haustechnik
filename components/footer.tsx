import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">MW</span>
              </div>
              <span className="text-white font-semibold text-lg">
                MainWerk Haustechnik
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Fachgerechte Lösungen für Heizung, Sanitär, Klima und Wärmepumpen in der Region Schweinfurt, Würzburg und Franken.
            </p>
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/60">
              Demo-Projekt / Website-Vorschau
            </span>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#leistungen" className="text-white/60 hover:text-white text-sm transition-colors">
                  Leistungen
                </Link>
              </li>
              <li>
                <Link href="#ablauf" className="text-white/60 hover:text-white text-sm transition-colors">
                  Ablauf
                </Link>
              </li>
              <li>
                <Link href="#projekte" className="text-white/60 hover:text-white text-sm transition-colors">
                  Projekte
                </Link>
              </li>
              <li>
                <Link href="#ueber-uns" className="text-white/60 hover:text-white text-sm transition-colors">
                  Über uns
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-white/60 hover:text-white text-sm transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#kontakt" className="text-white/60 hover:text-white text-sm transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Rechtliches</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/impressum" className="text-white/60 hover:text-white text-sm transition-colors">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="text-white/60 hover:text-white text-sm transition-colors">
                  Datenschutz
                </Link>
              </li>
            </ul>
            <p className="text-white/40 text-xs mt-6">
              Dies ist eine Demo-Website.<br />
              Alle Angaben sind beispielhaft.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-white/40 text-sm text-center">
            © {new Date().getFullYear()} MainWerk Haustechnik GmbH (Demo). Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}
