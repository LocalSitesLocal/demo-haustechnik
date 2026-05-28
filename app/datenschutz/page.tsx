import Link from 'next/link'

export default function DatenschutzPage() {
  return (
    <main className="min-h-screen bg-light-bg">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground mb-6">Datenschutz</h1>
        <p className="text-muted-text leading-relaxed mb-6">
          Diese Seite ist ein Demo-Projekt. Die Inhalte dienen ausschließlich als Platzhalter
          und stellen keine rechtsverbindliche Datenschutzerklärung dar.
        </p>
        <Link href="/" className="text-accent-blue hover:text-accent-blue-hover font-medium">
          Zur Startseite
        </Link>
      </div>
    </main>
  )
}
