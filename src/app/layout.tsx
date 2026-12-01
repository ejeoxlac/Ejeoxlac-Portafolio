import type { Metadata } from 'next'
import BackgroundMotion from '@/components/BackgroundMotion'
import Nav from '@/components/Nav'
import { LanguageProvider } from '@/lib/i18n'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bill Anthony Niño Riera — Ing. Informática',
  description: 'Portafolio de Bill Anthony Niño Riera, Ingeniero en Informática. Python, SQL, Docker, Git, Linux.',
  keywords: ['ingeniería informática', 'desarrollador', 'python', 'sql', 'docker', 'venezuela'],
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=localStorage.getItem('theme');var theme=stored==='light'||stored==='dark'?stored:'dark';document.documentElement.classList.toggle('dark',theme==='dark');document.documentElement.style.colorScheme=theme;var loc=localStorage.getItem('locale');var locale=loc==='en'||loc==='pt-BR'||loc==='es'?loc:'es';document.documentElement.lang=locale;}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <BackgroundMotion />
        <LanguageProvider>
          <Nav />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
