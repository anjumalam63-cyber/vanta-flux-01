'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from './use-reduced-motion'

interface UseMagneticOptions {
  /** How far the element travels toward the cursor, in pixels. */
  strength?: number
  /** Disable entirely (e.g. on touch devices). */
  disabled?: boolean
}

/**
 * Makes an element drift toward the pointer while hovered, and spring back
 * on leave. Attach the returned ref to the element that should feel magnetic.
 */
export function useMagnetic<T extends HTMLElement>({ strength = 0.35, disabled = false }: UseMagneticOptions = {}) {
  const ref = useRef<T | null>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || disabled || prefersReducedMotion) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const handlePointerMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const relativeX = event.clientX - (rect.left + rect.width / 2)
      const relativeY = event.clientY - (rect.top + rect.height / 2)
      gsap.to(el, {
        x: relativeX * strength,
        y: relativeY * strength,
        duration: 0.5,
        ease: 'power3.out',
      })
    }

    const handlePointerLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    }

    el.addEventListener('pointermove', handlePointerMove)
    el.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      el.removeEventListener('pointermove', handlePointerMove)
      el.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [strength, disabled, prefersReducedMotion])

  return ref
}
