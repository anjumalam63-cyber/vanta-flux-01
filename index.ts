export type ColorwayId = 'nocturne' | 'ultraviolet' | 'frost' | 'ember'

export interface Colorway {
  id: ColorwayId
  name: string
  description: string
  /** Hex applied to the main upper / mesh volume */
  upper: string
  /** Hex applied to the sole + midsole unit */
  sole: string
  /** Hex applied to the accent stripe, eyelets, and heel tab */
  accent: string
  /** Swatch preview shown in the UI (small gradient of upper + accent) */
  swatchFrom: string
  swatchTo: string
}

export interface HeroStat {
  label: string
  value: number
  suffix: string
  decimals?: number
}

export interface TechPart {
  id: string
  code: string
  name: string
  category: 'Cushioning' | 'Sole' | 'Upper' | 'Grip' | 'Comfort' | 'Materials'
  description: string
  /** Which sneaker mesh group this hotspot points to, for the exploded view */
  target: 'sole' | 'midStripe' | 'upperMesh' | 'heelCounter' | 'laces' | 'tongue'
}

export interface Review {
  id: string
  name: string
  role: string
  rating: number
  quote: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption: string
}
