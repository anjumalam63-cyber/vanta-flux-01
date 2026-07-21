'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  /** Play immediately on mount instead of waiting for scroll (used in the hero). */
  triggerOnMount?: boolean
  delay?: number
}

export function TextReveal({ text, as = 'h2', className, triggerOnMount = false, delay = 0 }: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const Tag = as

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const words = container.querySelectorAll<HTMLSpanElement>('[data-word]')

    if (prefersReducedMotion) {
      gsap.set(words, { opacity: 1, y: 0 })
      return
    }

    gsap.set(words, { opacity: 0, y: '110%' })

    const animation = gsap.to(words, {
      opacity: 1,
      y: '0%',
      duration: 1,
      ease: 'power4.out',
      stagger: 0.05,
      delay,
      scrollTrigger: triggerOnMount
        ? undefined
        : {
            trigger: container,
            start: 'top 85%',
            once: true,
          },
    })

    return () => {
      animation.scrollTrigger?.kill()
      animation.kill()
    }
  }, [prefersReducedMotion, triggerOnMount, delay])

  const words = text.split(' ')

  return (
    <Tag ref={containerRef as never} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.15em] align-bottom">
          <span data-word className="inline-block will-change-transform">
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  )
}
