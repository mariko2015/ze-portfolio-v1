'use client'

import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
} from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (prefersReducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#0071e3] via-[#5a45e8] to-[#af49d5]"
    />
  )
}

/**
 * Smoothly reveals an element only if it starts below the viewport fold on mount.
 * Elements already visible on initial load stay untouched at opacity 1 (no hydration flash),
 * and inline transform styles are cleared after animation finishes so CSS hover transitions remain silky.
 */
export function useSmoothScrollReveal(
  ref: React.RefObject<HTMLElement | null>,
  { delay = 0, y = 16 }: { delay?: number; y?: number } = {}
) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      return
    }

    el.style.opacity = '0'
    el.style.transform = `translate3d(0, ${y}px, 0)`

    let animation: Animation | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry?.isIntersecting) return
        observer.disconnect()

        animation = el.animate(
          [
            { opacity: 0, transform: `translate3d(0, ${y}px, 0)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          {
            duration: 620,
            delay: delay * 1000,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'forwards',
          }
        )

        animation.onfinish = () => {
          el.style.opacity = ''
          el.style.transform = ''
          animation?.cancel()
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -32px 0px' }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      animation?.cancel()
      el.style.opacity = ''
      el.style.transform = ''
    }
  }, [ref, delay, y])
}

interface RevealOnScrollProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  y = 16,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  useSmoothScrollReveal(ref, { delay, y })

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

interface SpotlightContainerProps {
  children: ReactNode
  className?: string
}

export function SpotlightSurface({
  children,
  className = '',
}: SpotlightContainerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      ref.current.style.setProperty('--spot-x', `${x}px`)
      ref.current.style.setProperty('--spot-y', `${y}px`)
    },
    [prefersReducedMotion]
  )

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-surface ${className}`}
    >
      {children}
    </div>
  )
}
