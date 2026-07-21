'use client'

import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import type { Colorway } from '@/types'

/** Matches the ref returned by useMouseParallax without depending on React's ref type exports. */
type PointerRef = { current: { x: number; y: number } }

/* ------------------------------------------------------------------ */
/*  Geometry — a stylized, sculptural sneaker silhouette built from    */
/*  extruded profile curves and rounded primitives. This is an         */
/*  intentional low-asset placeholder: it is not a scan of a real      */
/*  shoe. Drop a real model at /public/models/sneaker.glb and render   */
/*  <GLTFSneaker /> instead (exported below) to get true photoreal     */
/*  detail — the material-mutation and explode logic here carries      */
/*  over unchanged.                                                    */
/* ------------------------------------------------------------------ */

function buildSoleGeometry() {
  const shape = new THREE.Shape()
  shape.moveTo(-1.05, -0.42)
  shape.quadraticCurveTo(0.3, -0.48, 1.15, -0.4)
  shape.quadraticCurveTo(1.35, -0.38, 1.32, -0.12)
  shape.quadraticCurveTo(1.2, 0.02, 0.85, 0.05)
  shape.quadraticCurveTo(0.1, -0.05, -0.4, 0.02)
  shape.quadraticCurveTo(-0.85, 0.08, -1.02, 0.22)
  shape.quadraticCurveTo(-1.28, 0.1, -1.05, -0.42)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.95,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 4,
    steps: 1,
  })
  geometry.translate(0, 0, -0.475)
  geometry.computeVertexNormals()
  return geometry
}

function buildUpperGeometry() {
  const shape = new THREE.Shape()
  shape.moveTo(0.95, -0.05)
  shape.quadraticCurveTo(1.28, 0.0, 1.22, 0.42)
  shape.quadraticCurveTo(1.05, 0.62, 0.55, 0.72)
  shape.quadraticCurveTo(0.15, 0.78, -0.15, 0.85)
  shape.lineTo(-0.35, 0.92)
  shape.quadraticCurveTo(-0.75, 1.02, -0.98, 0.85)
  shape.quadraticCurveTo(-1.2, 0.65, -1.15, 0.25)
  shape.quadraticCurveTo(-1.1, 0.02, -0.85, -0.02)
  shape.quadraticCurveTo(-0.2, -0.1, 0.4, -0.08)
  shape.lineTo(0.95, -0.05)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.8,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
    steps: 1,
  })
  geometry.translate(0, 0, -0.4)
  geometry.computeVertexNormals()
  return geometry
}

const soleGeometry = buildSoleGeometry()
const upperGeometry = buildUpperGeometry()
const stripeGeometry = new THREE.CapsuleGeometry(0.055, 1.9, 4, 8)
const laceGeometry = new THREE.CapsuleGeometry(0.025, 0.42, 3, 6)

/* ------------------------------------------------------------------ */
/*  Explode offsets — direction each part travels toward when the      */
/*  exploded-view scroll progress (0..1) increases.                    */
/* ------------------------------------------------------------------ */
export type PartKey = 'sole' | 'midStripe' | 'upperMesh' | 'heelCounter' | 'laces' | 'tongue'

/** Approximate local-space center of each part at rest, used to anchor HTML hotspots. */
export const PART_BASE_ANCHOR: Record<PartKey, [number, number, number]> = {
  sole: [0.1, -0.25, 0],
  midStripe: [0.08, -0.1, 0.4],
  upperMesh: [0.1, 0.4, 0],
  heelCounter: [-0.98, 0.42, 0],
  tongue: [0.16, 0.78, 0],
  laces: [0.12, 0.82, 0],
}

export const EXPLODE_OFFSETS: Record<PartKey, THREE.Vector3> = {
  sole: new THREE.Vector3(0, -0.95, 0),
  midStripe: new THREE.Vector3(0, -0.1, 0.65),
  upperMesh: new THREE.Vector3(0, 0.55, 0),
  heelCounter: new THREE.Vector3(-0.55, 0.35, 0),
  tongue: new THREE.Vector3(0.15, 0.85, 0),
  laces: new THREE.Vector3(0, 1.15, 0),
}

function tweenColorTo(color: THREE.Color | undefined, hex: string, immediate: boolean) {
  if (!color) return
  const target = new THREE.Color(hex)
  if (immediate) {
    color.copy(target)
    return
  }
  gsap.to(color, { r: target.r, g: target.g, b: target.b, duration: 0.6, ease: 'power2.inOut' })
}

function tweenColor(material: THREE.MeshPhysicalMaterial | undefined, hex: string, immediate: boolean) {
  tweenColorTo(material?.color, hex, immediate)
}

interface SneakerModelProps {
  colorway: Colorway
  /** 0 = assembled, 1 = fully exploded */
  explodeFactor?: number
  autoRotate?: boolean
  /** -1..1 normalized pointer position, for subtle mouse-reactive tilt */
  pointer?: PointerRef
  scale?: number
}

export function SneakerModel({
  colorway,
  explodeFactor = 0,
  autoRotate = true,
  pointer,
  scale = 1,
}: SneakerModelProps) {
  const rootRef = useRef<THREE.Group>(null)
  const partRefs = useRef<Record<PartKey, THREE.Group | null>>({
    sole: null,
    midStripe: null,
    upperMesh: null,
    heelCounter: null,
    laces: null,
    tongue: null,
  })

  const soleMaterial = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: colorway.sole, roughness: 0.8, metalness: 0.05, clearcoat: 0.1 }),
    [] // eslint-disable-line react-hooks/exhaustive-deps
  )
  const upperMaterial = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: colorway.upper, roughness: 0.55, metalness: 0.1, clearcoat: 0.2 }),
    [] // eslint-disable-line react-hooks/exhaustive-deps
  )
  const accentMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: colorway.accent,
        roughness: 0.25,
        metalness: 0.3,
        clearcoat: 0.6,
        emissive: colorway.accent,
        emissiveIntensity: 0.35,
      }),
    [] // eslint-disable-line react-hooks/exhaustive-deps
  )
  const laceMaterial = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#D7DCE3', roughness: 0.85, metalness: 0 }),
    []
  )
  const isFirstRun = useRef(true)

  useEffect(() => {
    const immediate = isFirstRun.current
    tweenColor(soleMaterial, colorway.sole, immediate)
    tweenColor(upperMaterial, colorway.upper, immediate)
    tweenColor(accentMaterial, colorway.accent, immediate)
    tweenColorTo(accentMaterial.emissive, colorway.accent, immediate)
    isFirstRun.current = false
  }, [colorway, soleMaterial, upperMaterial, accentMaterial])

  useFrame((state, delta) => {
    const root = rootRef.current
    if (root) {
      if (autoRotate) {
        root.rotation.y += delta * 0.18
      }
      const targetTiltX = pointer ? pointer.current.y * 0.18 : 0
      const targetTiltZ = pointer ? -pointer.current.x * 0.12 : 0
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetTiltX, 4, delta)
      root.rotation.z = THREE.MathUtils.damp(root.rotation.z, targetTiltZ, 4, delta)
      root.position.y = THREE.MathUtils.damp(root.position.y, Math.sin(state.clock.elapsedTime * 0.6) * 0.05, 4, delta)
    }

    ;(Object.keys(partRefs.current) as PartKey[]).forEach((key) => {
      const part = partRefs.current[key]
      if (!part) return
      const offset = EXPLODE_OFFSETS[key]
      const tx = offset.x * explodeFactor
      const ty = offset.y * explodeFactor
      const tz = offset.z * explodeFactor
      part.position.x = THREE.MathUtils.damp(part.position.x, tx, 6, delta)
      part.position.y = THREE.MathUtils.damp(part.position.y, ty, 6, delta)
      part.position.z = THREE.MathUtils.damp(part.position.z, tz, 6, delta)
    })
  })

  return (
    <group ref={rootRef} scale={scale} dispose={null}>
      <group ref={(el) => void (partRefs.current.sole = el)}>
        <mesh geometry={soleGeometry} material={soleMaterial} castShadow receiveShadow />
      </group>

      <group ref={(el) => void (partRefs.current.midStripe = el)}>
        <mesh
          geometry={stripeGeometry}
          material={accentMaterial}
          position={[0.08, -0.1, 0.4]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        />
      </group>

      <group ref={(el) => void (partRefs.current.upperMesh = el)}>
        <mesh geometry={upperGeometry} material={upperMaterial} castShadow receiveShadow />
      </group>

      <group ref={(el) => void (partRefs.current.heelCounter = el)} position={[-0.98, 0.42, 0]} rotation={[0, 0, -0.18]}>
        <RoundedBox args={[0.32, 0.5, 0.68]} radius={0.08} smoothness={4} material={accentMaterial} castShadow />
      </group>

      <group ref={(el) => void (partRefs.current.tongue = el)} position={[0.16, 0.78, 0]} rotation={[0, 0, 0.22]}>
        <RoundedBox args={[0.42, 0.32, 0.42]} radius={0.07} smoothness={4} material={upperMaterial} castShadow />
      </group>

      <group ref={(el) => void (partRefs.current.laces = el)} position={[0.12, 0.82, 0]}>
        {[-0.28, -0.05, 0.18, 0.4].map((x, index) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh
              geometry={laceGeometry}
              material={laceMaterial}
              rotation={[0, 0, index % 2 === 0 ? 0.55 : -0.55]}
              position={[0, 0.02, 0]}
              castShadow
            />
          </group>
        ))}
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Drop-in replacement once a real asset exists at                    */
/*  /public/models/sneaker.glb. Wrap the consumer in <Suspense> and    */
/*  swap the import in sneaker-scene.tsx from SneakerModel to          */
/*  GLTFSneaker — the colorway/explode props are unchanged.            */
/* ------------------------------------------------------------------ */
export function GLTFSneaker({ colorway }: { colorway: Colorway }) {
  const { scene } = useGLTF('/models/sneaker.glb')

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        const name = child.name.toLowerCase()
        if (name.includes('upper')) tweenColor(child.material as unknown as THREE.MeshPhysicalMaterial, colorway.upper, false)
        if (name.includes('sole')) tweenColor(child.material as unknown as THREE.MeshPhysicalMaterial, colorway.sole, false)
        if (name.includes('accent')) tweenColor(child.material as unknown as THREE.MeshPhysicalMaterial, colorway.accent, false)
      }
    })
  }, [scene, colorway])

  return <primitive object={scene} dispose={null} />
}

// Once /public/models/sneaker.glb exists, uncomment to warm the cache:
// useGLTF.preload('/models/sneaker.glb')
