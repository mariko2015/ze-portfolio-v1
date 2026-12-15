'use client'

import { type ReactNode, useCallback, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useSmoothScrollReveal } from '@/components/motion/MotionPrimitives'

interface CertificationCardProps {
  children: ReactNode
  className?: string
  index: number
}

export default function CertificationCard({
  children,
  className = '',
  index,
}: CertificationCardProps) {
  const ref = useRef<HTMLLIElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useSmoothScrollReveal(ref, { delay: Math.min(index * 0.06, 0.18), y: 16 })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLLIElement>) => {
      if (prefersReducedMotion || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      ref.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
      ref.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
    },
    [prefersReducedMotion]
  )

  return (
    <li
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`certification-card spotlight-surface ${className}`}
    >
      {children}
    </li>
  )
}
