import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider'
import { SneakerProvider } from '@/context/sneaker-context'
import { Cursor } from '@/components/ui/cursor'
import { NoiseOverlay } from '@/components/effects/noise-overlay'
import { cn } from '@/lib/utils'
import './globals.css'

const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'VANTA FLUX-01 — Velocity has a shape.',
  description:
    'The VANTA FLUX-01: a nocturnal running silhouette built on a carbon flyplate, engineered knit, and zero-compromise comfort. Explore it in 3D.',
  metadataBase: new URL('https://vanta.example.com'),
  openGraph: {
    title: 'VANTA FLUX-01 — Velocity has a shape.',
    description: 'A nocturnal running silhouette engineered for the in-between moment. Explore it in 3D.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#07080c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(displayFont.variable, bodyFont.variable, monoFont.variable)}>
      <body className="bg-void font-body text-paper">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-paper px-5 py-3 text-sm font-medium text-void transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SneakerProvider>
          <SmoothScrollProvider>
            <Cursor />
            <NoiseOverlay />
            <main id="main-content">{children}</main>
          </SmoothScrollProvider>
        </SneakerProvider>
      </body>
    </html>
  )
}
