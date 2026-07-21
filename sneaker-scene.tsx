'use client'

import { Suspense, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei'
import { Bloom, DepthOfField, EffectComposer, Vignette } from '@react-three/postprocessing'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface SneakerSceneProps {
  children: ReactNode
  cameraPosition?: [number, number, number]
  enableOrbit?: boolean
  onOrbitChange?: (azimuthalDegrees: number) => void
  className?: string
}

function OrbitReporter({ onChange }: { onChange: (azimuthalDegrees: number) => void }) {
  const controlsRef = useRef<OrbitControlsImpl>(null)

  useFrame(() => {
    const controls = controlsRef.current
    if (!controls) return
    const degrees = (controls.getAzimuthalAngle() * 180) / Math.PI
    onChange(((degrees % 360) + 360) % 360)
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom
      minDistance={2.6}
      maxDistance={5.5}
      minPolarAngle={Math.PI / 3}
      maxPolarAngle={Math.PI / 1.7}
      rotateSpeed={0.5}
    />
  )
}

/**
 * Studio stage for the sneaker: three-point lighting, an HDR environment for
 * reflections, soft contact shadows, and filmic post-processing. Reused by
 * the hero, exploded-features, and 360-viewer sections via props rather than
 * re-implementing the Canvas each time.
 */
export function SneakerScene({
  children,
  cameraPosition = [0, 0.25, 4.4],
  enableOrbit = false,
  onOrbitChange,
  className,
}: SneakerSceneProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: cameraPosition, fov: 32 }}
      >
        <fog attach="fog" args={['#07080c', 5, 11]} />

        {/* Key light */}
        <directionalLight
          position={[3, 5, 2]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0001}
        />
        {/* Fill light, cool ion tone */}
        <spotLight position={[-4, 2.5, -1.5]} intensity={0.7} color="#4EF0FF" angle={0.55} penumbra={1} />
        {/* Rim light, ultraviolet tone */}
        <spotLight position={[3.5, 1.5, -3]} intensity={0.55} color="#7C6CFF" angle={0.55} penumbra={1} />
        <ambientLight intensity={0.35} />

        <Suspense fallback={null}>
          {children}
          {/*
            Uses a hosted HDR preset for convenience. For production,
            self-host the .hdr and pass `files="/hdr/studio.hdr"` instead so
            the reflections don't depend on an external CDN at runtime.
          */}
          <Environment preset="city" environmentIntensity={0.55} />
        </Suspense>

        <ContactShadows
          position={[0, -0.92, 0]}
          opacity={0.55}
          scale={9}
          blur={2.6}
          far={2.2}
          resolution={512}
          color="#000000"
        />

        {enableOrbit && (onOrbitChange ? <OrbitReporter onChange={onOrbitChange} /> : <OrbitReporter onChange={() => {}} />)}

        {!prefersReducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.55} luminanceThreshold={0.42} luminanceSmoothing={0.9} mipmapBlur />
            <DepthOfField focusDistance={0.015} focalLength={0.045} bokehScale={2.2} />
            <Vignette eskil={false} offset={0.22} darkness={0.6} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  )
}
