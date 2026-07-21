'use client'

import { useState } from 'react'
import { Move3d, ZoomIn } from 'lucide-react'
import { useSneaker } from '@/context/sneaker-context'
import { SneakerScene } from '@/components/3d/sneaker-scene'
import { SneakerModel } from '@/components/3d/sneaker-model'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'

export function Viewer360() {
  const { colorway } = useSneaker()
  const [azimuth, setAzimuth] = useState(0)

  return (
    <section id="viewer" className="relative bg-void py-32">
      <div className="container">
        <SectionHeading eyebrow="360°" title="Inspect every angle." align="center" className="mx-auto" />
      </div>

      <div className="relative mx-auto mt-10 h-[70vh] max-w-5xl">
        <SneakerScene
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          cameraPosition={[0, 0.2, 4.2]}
          enableOrbit
          onOrbitChange={setAzimuth}
        >
          <SneakerModel colorway={colorway} autoRotate={false} scale={1.4} />
        </SneakerScene>

        <GlassPanel className="pointer-events-none absolute left-6 top-6 flex items-center gap-2 px-4 py-2">
          <Move3d size={14} className="text-ion" aria-hidden="true" />
          <span className="font-mono text-xs text-chrome">DRAG TO ROTATE</span>
        </GlassPanel>

        <GlassPanel className="pointer-events-none absolute right-6 top-6 flex items-center gap-2 px-4 py-2">
          <ZoomIn size={14} className="text-ion" aria-hidden="true" />
          <span className="font-mono text-xs text-chrome">SCROLL TO ZOOM</span>
        </GlassPanel>

        <GlassPanel className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3">
          <span className="font-mono text-sm tabular-nums text-paper">{azimuth.toFixed(0).padStart(3, '0')}°</span>
        </GlassPanel>
      </div>
    </section>
  )
}
