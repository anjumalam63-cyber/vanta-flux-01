import { Instagram, Twitter, Youtube } from 'lucide-react'
import { BRAND, NAV_LINKS } from '@/lib/constants'

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
] as const

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void">
      <div className="container grid grid-cols-1 gap-12 py-20 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <span className="font-display text-2xl font-semibold text-paper">{BRAND.name}</span>
          <p className="max-w-xs text-sm text-chrome">{BRAND.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-chrome transition-colors hover:text-ion"
                  data-cursor="hover"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-start gap-6 md:items-end">
          <div className="flex gap-4">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-chrome transition-colors hover:border-ion hover:text-ion"
                data-cursor="hover"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="font-mono text-xs text-chrome/60">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
