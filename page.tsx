import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { Features } from '@/components/sections/features'
import { ColorVariants } from '@/components/sections/color-variants'
import { Viewer360 } from '@/components/sections/viewer-360'
import { Technology } from '@/components/sections/technology'
import { Gallery } from '@/components/sections/gallery'
import { Reviews } from '@/components/sections/reviews'
import { Pricing } from '@/components/sections/pricing'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <ColorVariants />
      <Viewer360 />
      <Technology />
      <Gallery />
      <Reviews />
      <Pricing />
      <Footer />
    </>
  )
}
