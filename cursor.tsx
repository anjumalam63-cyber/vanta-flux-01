'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

/**
 * Renders a custom cursor on fine-pointer devices only. Interactive elements
 * opt in by adding `data-cursor="hover"`; the ring scales up and picks up an
 * ion glow whenever it's over one of them.
 */
export function Cursor() {
  const prefersReducedMotion = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(false)
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const springConfig = { damping: 28, stiffness: 320, mass: 0.4 }
  const ringX = useSpring(mouseX, springConfig)
  const ringY = useSpring(mouseY, springConfig)

  useEffect(() => {
    setIsFinePointer(window.matchMedia('(pointer: fine)').matches)
  }, [])

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return

    const handlePointerMove = (event: PointerEvent) => {
      mouseX.set(event.clientX)
      mouseY.set(event.clientY)
      const target = event.target as HTMLElement
      setIsHoveringInteractive(Boolean(target.closest('[data-cursor="hover"]')))
    }
    const handlePointerDown = () => setIsPressed(true)
    const handlePointerUp = () => setIsPressed(false)

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)
    document.body.classList.add('cursor-active')

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      document.body.classList.remove('cursor-active')
    }
  }, [isFinePointer, prefersReducedMotion, mouseX, mouseY])

  if (!isFinePointer || prefersReducedMotion) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute rounded-full bg-ion"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: isPressed ? 6 : 8, height: isPressed ? 6 : 8 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        className="absolute rounded-full border border-ion/60"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: isHoveringInteractive ? 64 : 32,
          height: isHoveringInteractive ? 64 : 32,
          opacity: isHoveringInteractive ? 1 : 0.5,
          boxShadow: isHoveringInteractive ? '0 0 30px rgba(78,240,255,0.45)' : '0 0 0 rgba(78,240,255,0)',
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}
