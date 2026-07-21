import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind class lists, resolving conflicting utility classes
 * (e.g. "px-2" vs "px-4") in favor of the last one supplied.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Clamps a number between a min and max. */
export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

/** Linear interpolation between two values. */
export function lerp(start: number, end: number, t: number) {
  return start + (end - start) * t
}

/** Maps a value from one numeric range to another. */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) {
  return outMin + ((value - inMin) * (outMax - outMin)) / (inMax - inMin)
}
