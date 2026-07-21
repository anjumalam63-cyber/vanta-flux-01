'use client'

import { forwardRef } from 'react'
import { Button, type ButtonProps } from '@/components/ui/button'
import { useMagnetic } from '@/hooks/use-magnetic'

/**
 * A Button that drifts toward the cursor while hovered. Ref forwarding is
 * intentionally dropped in favor of the internal magnetic ref, since a
 * magnetic element can only track one target.
 */
export const MagneticButton = forwardRef<HTMLButtonElement, ButtonProps>((props, _ref) => {
  const magneticRef = useMagnetic<HTMLButtonElement>({ strength: 0.4 })
  return <Button ref={magneticRef} {...props} />
})
MagneticButton.displayName = 'MagneticButton'
