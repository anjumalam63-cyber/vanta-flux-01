'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GALLERY_IMAGES } from '@/lib/constants'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

function ParallaxFrame({ image }: { image: (typeof GALLERY_IMAGES)[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : ['-8%', '8%'])

  return (
    <div ref={ref} className="relative h-[85vh] w-full overflow-hidden">
      <motion.img
        src={image.src}
        alt={image.alt}
        style={{ y }}
        className="h-[116%] w-full scale-105 object-cover"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-void/20" />
      <span className="absolute bottom-8 left-8 rounded-full border border-white/10 bg-void/50 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-paper backdrop-blur-md">
        {image.caption}
      </span>
    </div>
  )
}

function KineticInterlude({ text }: { text: string }) {
  const prefersReducedMotion = useReducedMotion()
  const repeated = Array.from({ length: 4 }, () => text).join('  \u2022  ')

  return (
    <div className="overflow-hidden bg-void py-10">
      <div
        className={cn(
          'whitespace-nowrap font-display text-display-md text-white/10',
          !prefersReducedMotion && 'animate-marquee'
        )}
      >
        <span className="mr-8">{repeated}</span>
        <span aria-hidden="true">{repeated}</span>
      </div>
    </div>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="relative bg-void">
      <div className="container py-24 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-ion">Lifestyle</span>
        <h2 className="mt-4 font-display text-display-lg text-paper">Built for the miles between.</h2>
      </div>

      <ParallaxFrame image={GALLERY_IMAGES[0]!} />
      <KineticInterlude text="VANTA FLUX-01" />
      <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
        <ParallaxFrame image={GALLERY_IMAGES[1]!} />
        <ParallaxFrame image={GALLERY_IMAGES[2]!} />
      </div>
      <KineticInterlude text="ENGINEERED FOR NIGHT" />
      <ParallaxFrame image={GALLERY_IMAGES[3]!} />
      <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
        <ParallaxFrame image={GALLERY_IMAGES[4]!} />
        <ParallaxFrame image={GALLERY_IMAGES[5]!} />
      </div>
    </section>
  )
}
