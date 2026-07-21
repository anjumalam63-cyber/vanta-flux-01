import type { Colorway, GalleryImage, HeroStat, Review, TechPart } from '@/types'

export const BRAND = {
  name: 'VANTA',
  model: 'FLUX-01',
  tagline: 'Velocity has a shape.',
} as const

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Colorways', href: '#colorways' },
  { label: '360°', href: '#viewer' },
  { label: 'Technology', href: '#technology' },
  { label: 'Reviews', href: '#reviews' },
] as const

export const HERO_STATS: HeroStat[] = [
  { label: 'Weight', value: 218, suffix: 'G' },
  { label: 'Energy Return', value: 87, suffix: '%' },
  { label: 'Heel-Toe Drop', value: 6, suffix: 'MM' },
  { label: 'Stack Height', value: 39, suffix: 'MM' },
]

export const COLORWAYS: Colorway[] = [
  {
    id: 'nocturne',
    name: 'Nocturne',
    description: 'Void black upper with an ion-cyan trim — the FLUX-01 as it was designed.',
    upper: '#111319',
    sole: '#0A0B0F',
    accent: '#4EF0FF',
    swatchFrom: '#111319',
    swatchTo: '#4EF0FF',
  },
  {
    id: 'ultraviolet',
    name: 'Ultraviolet',
    description: 'Deep graphite mesh cut with a saturated ultraviolet accent stripe.',
    upper: '#16141F',
    sole: '#0C0B12',
    accent: '#7C6CFF',
    swatchFrom: '#16141F',
    swatchTo: '#7C6CFF',
  },
  {
    id: 'frost',
    name: 'Frost',
    description: 'Brushed chrome upper over a matte black sole — the coldest colorway.',
    upper: '#D7DCE3',
    sole: '#101114',
    accent: '#A9AFBB',
    swatchFrom: '#D7DCE3',
    swatchTo: '#A9AFBB',
  },
  {
    id: 'ember',
    name: 'Ember',
    description: 'Blacked-out construction with a molten ember stripe at the midsole.',
    upper: '#15100E',
    sole: '#0A0807',
    accent: '#FF6B3D',
    swatchFrom: '#15100E',
    swatchTo: '#FF6B3D',
  },
]

export const TECH_PARTS: TechPart[] = [
  {
    id: 'aerocore',
    code: 'MAT.01',
    name: 'AeroCore Foam',
    category: 'Cushioning',
    description:
      'A nitrogen-infused midsole compound that compresses under load and snaps back with 87% energy return — soft on landing, propulsive on toe-off.',
    target: 'sole',
  },
  {
    id: 'flyplate',
    code: 'MAT.02',
    name: 'Carbon Flyplate',
    category: 'Sole',
    description:
      'A full-length carbon plate tuned to flex through the forefoot, storing energy each stride and releasing it on push-off.',
    target: 'sole',
  },
  {
    id: 'knitshell',
    code: 'MAT.03',
    name: 'KnitShell Mesh',
    category: 'Upper',
    description:
      'Single-piece engineered knit, denser at the midfoot for lockdown and open at the toe box for airflow — zero stitching, zero hot spots.',
    target: 'upperMesh',
  },
  {
    id: 'hexgrip',
    code: 'MAT.04',
    name: 'HexGrip Outsole',
    category: 'Grip',
    description:
      'A hexagonal lug pattern that keys into wet asphalt and dry track alike, siping at the flex grooves for silent, sure footing.',
    target: 'sole',
  },
  {
    id: 'flexcradle',
    code: 'MAT.05',
    name: 'FlexCradle Collar',
    category: 'Comfort',
    description:
      'A foam collar molded around the ankle that holds the heel without pressure points, cut low enough to disappear once laced.',
    target: 'heelCounter',
  },
  {
    id: 'nanoseal',
    code: 'MAT.06',
    name: 'NanoSeal Coating',
    category: 'Materials',
    description:
      'An invisible hydrophobic layer across the upper that beads water and resists staining without changing the hand-feel of the knit.',
    target: 'midStripe',
  },
]

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'M. Alvarez',
    role: 'Marathon runner, Chicago',
    rating: 5,
    quote:
      'The flyplate is the first one that actually feels like it is working with my stride instead of against it. Negative-split my last long run without trying.',
  },
  {
    id: 'r2',
    name: 'J. Okafor',
    role: 'Physical therapist, Austin',
    rating: 5,
    quote:
      'I recommend these to patients coming back from foot injuries. The collar holds the heel so well that lockdown finally is not a compromise.',
  },
  {
    id: 'r3',
    name: 'S. Nakamura',
    role: 'Sneaker collector, Tokyo',
    rating: 4,
    quote:
      'Ultraviolet is the colorway I did not know I needed. The knit catches light in a way photos genuinely do not do justice.',
  },
  {
    id: 'r4',
    name: 'D. Whitfield',
    role: 'Studio trainer, London',
    rating: 5,
    quote:
      'Wore Frost through a full HIIT cycle before a 6-mile cooldown. No hot spots, no break-in period. Out of the box, done.',
  },
  {
    id: 'r5',
    name: 'A. Petrova',
    role: 'Industrial designer, Berlin',
    rating: 5,
    quote:
      'The exploded view on the site is not just a gimmick — you can actually see why the heel counter is shaped the way it is.',
  },
]

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', src: '/images/lifestyle/01.svg', alt: 'Runner mid-stride at dusk under city lights', caption: 'Dusk, mile eleven' },
  { id: 'g2', src: '/images/lifestyle/02.svg', alt: 'Close-up of the FLUX-01 outsole grip pattern', caption: 'HexGrip, wet asphalt' },
  { id: 'g3', src: '/images/lifestyle/03.svg', alt: 'Sneaker resting on a concrete ledge at night', caption: 'Between reps' },
  { id: 'g4', src: '/images/lifestyle/04.svg', alt: 'Motion blur of a runner passing under a light beam', caption: 'Negative split' },
  { id: 'g5', src: '/images/lifestyle/05.svg', alt: 'Studio detail shot of the knit upper texture', caption: 'KnitShell, macro' },
  { id: 'g6', src: '/images/lifestyle/06.svg', alt: 'Skyline view from an elevated running track at night', caption: 'Nocturne route' },
]

export const PRICE = {
  amount: 260,
  currency: 'USD',
} as const
