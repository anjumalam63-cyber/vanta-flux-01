'use client'

import { useEffect, useRef } from 'react'

export interface NormalizedPointer {
  x: number
  y: number
}

/**
 * Tracks pointer position normalized to a -1..1 range on both axes, written
 * into a mutable ref (not state) so consumers like useFrame loops can read
 * the latest value every frame without triggering React re-renders.
 */
export function useMouseParallax() {
  const pointer = useRef<NormalizedPointer>({ x: 0, y: 0 })

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      }
    }
    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  return pointer
}
