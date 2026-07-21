'use client'

import { useState } from 'react'
import { useSneaker } from '@/context/sneaker-context'
import { PRICE, BRAND } from '@/lib/constants'
import { GlassPanel } from '@/components/ui/glass-panel'
import { AddToCartButton } from '@/components/ui/add-to-cart-button'
import { cn } from '@/lib/utils'

const SIZES = [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13]

export function Pricing() {
  const { colorway } = useSneaker()
  const [size, setSize] = useState<number | null>(9.5)

  return (
    <section id="pricing" className="relative bg-void py-32">
      <div className="container flex justify-center">
        <GlassPanel className="w-full max-w-xl p-10">
          <div className="flex items-start justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                {BRAND.name} / {BRAND.model}
              </span>
              <h2 className="mt-2 font-display text-3xl text-paper">{colorway.name}</h2>
            </div>
            <span
              className="h-12 w-12 shrink-0 rounded-full border border-white/15"
              style={{ background: `linear-gradient(135deg, ${colorway.swatchFrom}, ${colorway.swatchTo})` }}
              aria-hidden="true"
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-chrome">{colorway.description}</p>

          <div className="mt-8 flex items-baseline gap-2">
            <span className="font-display text-4xl text-paper">${PRICE.amount}</span>
            <span className="font-mono text-xs uppercase tracking-widest text-chrome">{PRICE.currency}</span>
          </div>

          <fieldset className="mt-8">
            <legend className="font-mono text-xs uppercase tracking-[0.2em] text-chrome">Size (US)</legend>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {SIZES.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={size === value}
                  onClick={() => setSize(value)}
                  data-cursor="hover"
                  className={cn(
                    'rounded-xl border py-2.5 text-sm transition-colors',
                    size === value
                      ? 'border-ion bg-ion/10 text-ion'
                      : 'border-white/10 text-chrome hover:border-white/30 hover:text-paper'
                  )}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8">
            <AddToCartButton label={`Add to Cart — $${PRICE.amount}`} />
          </div>

          <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/70">
            Free shipping · 30-day returns
          </p>
        </GlassPanel>
      </div>
    </section>
  )
}
