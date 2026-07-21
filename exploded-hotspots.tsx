'use client'

import { Html } from '@react-three/drei'
import { EXPLODE_OFFSETS, PART_BASE_ANCHOR, type PartKey } from '@/components/3d/sneaker-model'
import { cn } from '@/lib/utils'

interface ExplodedHotspotsProps {
  explodeFactor: number
  activeTarget: PartKey | null
}

const PART_KEYS = Object.keys(PART_BASE_ANCHOR) as PartKey[]

export function ExplodedHotspots({ explodeFactor, activeTarget }: ExplodedHotspotsProps) {
  return (
    <>
      {PART_KEYS.map((key) => {
        const base = PART_BASE_ANCHOR[key]
        const offset = EXPLODE_OFFSETS[key]
        const position: [number, number, number] = [
          base[0] + offset.x * explodeFactor,
          base[1] + offset.y * explodeFactor,
          base[2] + offset.z * explodeFactor,
        ]
        const isActive = activeTarget === key

        return (
          <Html key={key} position={position} center distanceFactor={8} zIndexRange={[10, 0]}>
            <div
              className={cn(
                'h-3 w-3 rounded-full border transition-all duration-300',
                isActive
                  ? 'scale-150 border-ion bg-ion shadow-[0_0_16px_4px_rgba(78,240,255,0.6)]'
                  : 'border-chrome/60 bg-graphite/80'
              )}
              aria-hidden="true"
            />
          </Html>
        )
      })}
    </>
  )
}
