'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { COLORWAYS } from '@/lib/constants'
import type { Colorway, ColorwayId } from '@/types'

interface SneakerContextValue {
  colorway: Colorway
  setColorwayId: (id: ColorwayId) => void
  explodeFactor: number
  setExplodeFactor: (value: number) => void
}

const SneakerContext = createContext<SneakerContextValue | null>(null)

export function SneakerProvider({ children }: { children: ReactNode }) {
  const [colorwayId, setColorwayId] = useState<ColorwayId>('nocturne')
  const [explodeFactor, setExplodeFactor] = useState(0)

  const value = useMemo<SneakerContextValue>(() => {
    const colorway = COLORWAYS.find((c) => c.id === colorwayId) ?? COLORWAYS[0]!
    return { colorway, setColorwayId, explodeFactor, setExplodeFactor }
  }, [colorwayId, explodeFactor])

  return <SneakerContext.Provider value={value}>{children}</SneakerContext.Provider>
}

export function useSneaker() {
  const ctx = useContext(SneakerContext)
  if (!ctx) throw new Error('useSneaker must be used within a SneakerProvider')
  return ctx
}
