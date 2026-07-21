'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'

type CartState = 'idle' | 'loading' | 'success'

interface AddToCartButtonProps {
  label: string
  className?: string
}

function DrawnCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <motion.path
        d="M4 12.5L9.5 18L20 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      />
    </svg>
  )
}

export function AddToCartButton({ label, className }: AddToCartButtonProps) {
  const [state, setState] = useState<CartState>('idle')

  function handleClick() {
    if (state !== 'idle') return
    setState('loading')
    window.setTimeout(() => setState('success'), 1100)
    window.setTimeout(() => setState('idle'), 3200)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      data-cursor="hover"
      aria-live="polite"
      className={cn(
        'relative h-16 w-full overflow-hidden rounded-full bg-paper text-void transition-shadow',
        state === 'idle' && 'hover:shadow-glow',
        className
      )}
    >
      {state === 'loading' && (
        <motion.span
          className="absolute inset-y-0 left-0 bg-ion"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        />
      )}

      <span className="relative flex h-full items-center justify-center gap-2 font-medium tracking-wide">
        <AnimatePresence mode="wait" initial={false}>
          {state === 'idle' && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <ShoppingBag size={18} aria-hidden="true" />
              {label}
            </motion.span>
          )}
          {state === 'loading' && (
            <motion.span
              key="loading"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              Lacing up…
            </motion.span>
          )}
          {state === 'success' && (
            <motion.span
              key="success"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <DrawnCheck />
              Added to cart
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  )
}
