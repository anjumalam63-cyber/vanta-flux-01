'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

export function GradientBackground() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base animated gradient wash */}
      <div
        className="absolute inset-0 animate-gradient-shift opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(124,108,255,0.16), transparent 45%), radial-gradient(circle at 80% 30%, rgba(78,240,255,0.14), transparent 45%), radial-gradient(circle at 50% 90%, rgba(78,240,255,0.08), transparent 55%)',
          backgroundSize: '180% 180%',
        }}
      />

      {/* Moving light beams */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute -left-1/4 top-0 h-[140%] w-1/3 origin-top bg-gradient-to-b from-ion/10 via-ion/0 to-transparent blur-3xl"
            style={{ rotate: -18 }}
            animate={{ x: ['0%', '12%', '0%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -right-1/4 top-0 h-[140%] w-1/3 origin-top bg-gradient-to-b from-ultraviolet/10 via-ultraviolet/0 to-transparent blur-3xl"
            style={{ rotate: 16 }}
            animate={{ x: ['0%', '-10%', '0%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {/* Soft fog toward the bottom edge, to ground the product */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-void to-transparent" />
      <div className="absolute inset-0 bg-void/10" />
    </div>
  )
}
