import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function GlassPanel({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-white/10 bg-graphite/60 shadow-panel backdrop-blur-xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
