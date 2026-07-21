'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

gsap.registerPlugin(ScrollTrigger)

interface AnimatedCounterProps {
  value: number
  suffix?: string
  decimals?: number
  className?: string
}

export function AnimatedCounter({ value, suffix = '', decimals = 0, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    if (prefersReducedMotion) {
      el.textContent = `${value.toFixed(decimals)}${suffix}`
      return
    }

    const counter = { current: 0 }
    const animation = gsap.to(counter, {
      current: value,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
      onUpdate: () => {
        el.textContent = `${counter.current.toFixed(decimals)}${suffix}`
      },
    })

    return () => {
      animation.scrollTrigger?.kill()
      animation.kill()
    }
  }, [value, suffix, decimals, prefersReducedMotion])

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  )
}
