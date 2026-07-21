'use client'

import { Star } from 'lucide-react'
import { REVIEWS } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/section-heading'
import { GlassPanel } from '@/components/ui/glass-panel'
import { TiltCard } from '@/components/ui/tilt-card'

function Rating({ value }: { value: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={14}
          className={index < value ? 'fill-ion text-ion' : 'text-graphite-2'}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part.replace('.', '')[0])
    .join('')
    .toUpperCase()
}

export function Reviews() {
  return (
    <section id="reviews" className="relative bg-void py-32">
      <div className="container">
        <SectionHeading eyebrow="Reviews" title="Worn in, then worn out." description="What runners are saying about the FLUX-01." />
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:container lg:px-4">
        {REVIEWS.map((review) => (
          <TiltCard key={review.id} className="w-[85vw] shrink-0 snap-start sm:w-[380px]">
            <GlassPanel className="flex h-full flex-col justify-between gap-6 p-8">
              <Rating value={review.rating} />
              <p className="font-display text-lg leading-snug text-paper">&ldquo;{review.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ion to-ultraviolet font-mono text-xs font-semibold text-void">
                  {initials(review.name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-paper">{review.name}</p>
                  <p className="text-xs text-chrome">{review.role}</p>
                </div>
              </div>
            </GlassPanel>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
