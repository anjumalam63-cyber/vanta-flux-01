'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSneaker } from '@/context/sneaker-context'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { TECH_PARTS } from '@/lib/constants'
import { SneakerScene } from '@/components/3d/sneaker-scene'
import { SneakerModel } from '@/components/3d/sneaker-model'
import { ExplodedHotspots } from '@/components/3d/exploded-hotspots'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

export function Features() {
  const { colorway } = useSneaker()
  const prefersReducedMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const [explodeFactor, setExplodeFactor] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) {
      setExplodeFactor(0.45)
      return
    }

    const track = trackRef.current
    if (!track) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          setExplodeFactor(self.progress)
          setActiveIndex(Math.min(TECH_PARTS.length - 1, Math.floor(self.progress * TECH_PARTS.length)))
        },
      })
      return () => trigger.kill()
    })

    mm.add('(max-width: 1023px)', () => {
      // No pin on smaller screens — just ease the explode in once, in normal flow.
      const trigger = ScrollTrigger.create({
        trigger: track,
        start: 'top 70%',
        end: 'top 20%',
        scrub: 0.6,
        onUpdate: (self) => setExplodeFactor(self.progress * 0.6),
      })
      return () => trigger.kill()
    })

    return () => mm.revert()
  }, [prefersReducedMotion])

  const activePart = TECH_PARTS[activeIndex] ?? TECH_PARTS[0]!

  return (
    <section
      id="features"
      ref={trackRef}
      className="relative bg-void"
      style={prefersReducedMotion ? undefined : { height: `${TECH_PARTS.length * 65}vh` }}
    >
      <div className={cn('flex flex-col justify-center py-24 lg:py-0', !prefersReducedMotion && 'lg:sticky lg:top-0 lg:h-screen')}>
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 h-[50vh] lg:order-1 lg:h-[70vh]">
            <SneakerScene className="absolute inset-0" cameraPosition={[0.6, 0.3, 4.6]}>
              <SneakerModel colorway={colorway} autoRotate={false} explodeFactor={explodeFactor} scale={1.5} />
              <ExplodedHotspots explodeFactor={explodeFactor} activeTarget={activePart.target} />
            </SneakerScene>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Anatomy"
              title="Engineered, part by part."
              description="Every panel on the FLUX-01 earns its place. Scroll to take it apart."
            />
            <div className="mt-10 flex flex-col gap-3" role="list">
              {TECH_PARTS.map((part, index) => (
                <GlassPanel
                  key={part.id}
                  role="listitem"
                  tabIndex={0}
                  onMouseEnter={() => prefersReducedMotion && setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={cn(
                    'cursor-default p-5 transition-all duration-500',
                    index === activeIndex ? 'border-ion/50 opacity-100' : 'border-white/5 opacity-50'
                  )}
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ion">
                    {part.code} — {part.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg text-paper">{part.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-chrome">{part.description}</p>
                </GlassPanel>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
