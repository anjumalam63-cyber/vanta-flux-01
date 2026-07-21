'use client'

import { BRAND, HERO_STATS, PRICE } from '@/lib/constants'
import { useSneaker } from '@/context/sneaker-context'
import { useMouseParallax } from '@/hooks/use-mouse-parallax'
import { SneakerScene } from '@/components/3d/sneaker-scene'
import { SneakerModel } from '@/components/3d/sneaker-model'
import { GradientBackground } from '@/components/effects/gradient-background'
import { FloatingParticles } from '@/components/effects/floating-particles'
import { TextReveal } from '@/components/ui/text-reveal'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { MagneticButton } from '@/components/ui/magnetic-button'

export function Hero() {
  const { colorway } = useSneaker()
  const pointer = useMouseParallax()

  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden bg-void">
      <GradientBackground />
      <FloatingParticles count={40} />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-32 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-ion">
          {BRAND.name} / {BRAND.model} / {colorway.name.toUpperCase()} COLORWAY
        </span>

        <TextReveal
          as="h1"
          text={BRAND.tagline}
          triggerOnMount
          delay={0.2}
          className="mt-6 font-display text-display-2xl text-paper"
        />

        <p className="mt-6 max-w-md text-base leading-relaxed text-chrome">
          The {BRAND.model} — a nocturnal running silhouette built on a carbon flyplate, engineered knit, and
          zero-compromise comfort.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <MagneticButton asChild size="default">
            <a href="#pricing">
              Shop {BRAND.model} — ${PRICE.amount}
            </a>
          </MagneticButton>
          <MagneticButton asChild variant="outline" size="default">
            <a href="#viewer">Explore in 360°</a>
          </MagneticButton>
        </div>
      </div>

      <SneakerScene className="pointer-events-none absolute inset-0 z-20" cameraPosition={[0, 0.15, 3.8]}>
        <group position={[0, 0.32, 0]}>
          <SneakerModel colorway={colorway} autoRotate pointer={pointer} scale={1.3} />
        </group>
      </SneakerScene>

      <div className="relative z-30 border-t border-white/10 bg-void/40 backdrop-blur-sm">
        <div className="container grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
              <span className="font-mono text-2xl font-semibold text-paper sm:text-3xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-chrome">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
