'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Droplets, Fingerprint, HeartHandshake, Layers, Wind, Zap } from 'lucide-react'
import { TECH_PARTS } from '@/lib/constants'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'
import { TiltCard } from '@/components/ui/tilt-card'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const ICONS = [Layers, Zap, Wind, Fingerprint, HeartHandshake, Droplets] as const

const SPANS = [
  'md:col-span-2 md:row-span-2',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
]

export function Technology() {
  const prefersReducedMotion = useReducedMotion()
  const gridRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion) return
    const cards = gridRef.current?.querySelectorAll('[data-tech-card]')
    if (!cards || cards.length === 0) return

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12 }),
        once: true,
      })
      gsap.set(cards, { opacity: 0, y: 40, scale: 0.96 })
    }, gridRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section id="technology" className="relative bg-void py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Technology"
          title="The engineering behind the feel."
          description="Six systems, working as one — from the plate underfoot to the coating you never see."
        />

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-5 md:auto-rows-[240px] md:grid-cols-3"
        >
          {TECH_PARTS.map((part, index) => {
            const Icon = ICONS[index % ICONS.length]!
            return (
              <TiltCard key={part.id} className={cn(SPANS[index], 'h-full')}>
                <GlassPanel
                  data-tech-card
                  className={cn(
                    'flex h-full flex-col justify-between p-7 transition-colors hover:border-ion/40',
                    index === 0 && 'bg-gradient-to-br from-graphite to-graphite-2'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-ion">{part.code}</span>
                    <Icon size={index === 0 ? 32 : 22} className="text-chrome" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={cn('font-display text-paper', index === 0 ? 'text-2xl' : 'text-lg')}>{part.name}</h3>
                    <p className={cn('mt-2 text-chrome', index === 0 ? 'text-sm leading-relaxed' : 'text-xs leading-relaxed')}>
                      {part.description}
                    </p>
                  </div>
                </GlassPanel>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
