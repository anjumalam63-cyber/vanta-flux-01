'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface Particle {
  id: number
  left: number
  top: number
  size: number
  duration: number
  delay: number
  color: string
}

function generateParticles(count: number): Particle[] {
  const colors = ['#4EF0FF', '#7C6CFF', '#F6F7F9']
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 2.5 + 1,
    duration: Math.random() * 8 + 8,
    delay: Math.random() * 6,
    color: colors[id % colors.length]!,
  }))
}

export function FloatingParticles({ count = 36 }: { count?: number }) {
  const particles = useMemo(() => generateParticles(count), [count])
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            opacity: 0.5,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -28, 0],
                  opacity: [0.15, 0.65, 0.15],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
