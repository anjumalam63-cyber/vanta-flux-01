'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from '@react-three/drei'
import { useSneaker } from '@/context/sneaker-context'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { COLORWAYS } from '@/lib/constants'
import { SneakerScene } from '@/components/3d/sneaker-scene'
import { SneakerModel } from '@/components/3d/sneaker-model'
import { SectionHeading } from '@/components/ui/section-heading'
import { cn } from '@/lib/utils'

export function ColorVariants() {
  const { colorway, setColorwayId } = useSneaker()
  const prefersReducedMotion = useReducedMotion()
  const [burstId, setBurstId] = useState(0)
  const [showBurst, setShowBurst] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || burstId === 0) return
    setShowBurst(true)
    const timeout = setTimeout(() => setShowBurst(false), 900)
    return () => clearTimeout(timeout)
  }, [burstId, prefersReducedMotion])

  return (
    <section id="colorways" className="relative bg-void py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Colorways"
          title="Four ways to move."
          description="Every colorway shares the same engineering — only the finish changes."
          align="center"
          className="mx-auto"
        />
      </div>

      <div className="relative mx-auto mt-8 h-[55vh] max-w-4xl">
        <SneakerScene className="absolute inset-0" cameraPosition={[0, 0.2, 4]}>
          <SneakerModel colorway={colorway} autoRotate scale={1.35} />
          {showBurst && (
            <Sparkles count={60} scale={3.2} size={3.5} speed={1.4} color={colorway.accent} noise={0.4} />
          )}
        </SneakerScene>
      </div>

      <div className="container mt-4 flex flex-col items-center gap-8">
        <div className="flex flex-wrap items-center justify-center gap-5" role="group" aria-label="Colorway selection">
          {COLORWAYS.map((cw) => {
            const isActive = cw.id === colorway.id
            return (
              <motion.button
                key={cw.id}
                type="button"
                aria-pressed={isActive}
                aria-label={`View the ${cw.name} colorway`}
                data-cursor="hover"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setColorwayId(cw.id)
                  setBurstId((id) => id + 1)
                }}
                className="flex flex-col items-center gap-3 rounded-2xl p-2"
              >
                <span
                  className={cn(
                    'h-14 w-14 rounded-full border-2 shadow-lg transition-all duration-300',
                    isActive ? 'border-ion shadow-glow' : 'border-white/15'
                  )}
                  style={{ background: `linear-gradient(135deg, ${cw.swatchFrom}, ${cw.swatchTo})` }}
                />
                <span className={cn('font-mono text-xs uppercase tracking-[0.2em]', isActive ? 'text-ion' : 'text-chrome')}>
                  {cw.name}
                </span>
              </motion.button>
            )
          })}
        </div>

        <p className="max-w-md text-center text-sm text-chrome">{colorway.description}</p>
      </div>
    </section>
  )
}
