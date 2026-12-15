'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface ShowcaseItem {
  href: string
  src: string
  alt: string
  lead: string
  title: string
  className: string
  baseRotate: number
  baseY: number
  priority?: boolean
}

const showcaseItems: ShowcaseItem[] = [
  {
    href: '/experience-detail/Skyline',
    src: '/skyline.jpg',
    alt: 'Skyline: lunar mission planning for NASA Space Apps Challenge 2026',
    lead: "Exploring what's next.",
    title: 'Skyline',
    className: 'showcase-skyline',
    baseRotate: -2,
    baseY: 4,
    priority: true,
  },
  {
    href: '/experience-detail/ConsumerIQ',
    src: '/consumeriq.jpg',
    alt: 'ConsumerIQ: validate real market demand before you build',
    lead: 'Understanding what matters.',
    title: 'ConsumerIQ',
    className: 'showcase-consumer',
    baseRotate: 2,
    baseY: 18,
  },
]

const springConfig = { stiffness: 150, damping: 24, mass: 0.75 }

function InteractiveShowcaseCard({ item }: { item: ShowcaseItem }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const targetRotate = useMotionValue(item.baseRotate)
  const targetY = useMotionValue(item.baseY)
  const targetScale = useMotionValue(1)
  const targetRotateX = useMotionValue(0)
  const targetRotateY = useMotionValue(0)

  const rotate = useSpring(targetRotate, springConfig)
  const y = useSpring(targetY, springConfig)
  const scale = useSpring(targetScale, springConfig)
  const rotateX = useSpring(targetRotateX, springConfig)
  const rotateY = useSpring(targetRotateY, springConfig)

  const canTilt = useCallback(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return false
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches
  }, [prefersReducedMotion])

  const handlePointerEnter = useCallback(() => {
    if (!canTilt()) return
    targetRotate.set(0)
    targetY.set(-6)
    targetScale.set(1.014)
  }, [canTilt, targetRotate, targetScale, targetY])

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canTilt() || !cardRef.current) return
      const rect = cardRef.current.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      targetRotateY.set(px * 4.5)
      targetRotateX.set(-py * 3.5)
      cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
      cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
    },
    [canTilt, targetRotateX, targetRotateY]
  )

  const handlePointerLeave = useCallback(() => {
    targetRotate.set(item.baseRotate)
    targetY.set(item.baseY)
    targetScale.set(1)
    targetRotateX.set(0)
    targetRotateY.set(0)
  }, [
    item.baseRotate,
    item.baseY,
    targetRotate,
    targetRotateX,
    targetRotateY,
    targetScale,
    targetY,
  ])

  return (
    <motion.div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: 1100,
              rotate,
              y,
              scale,
              rotateX,
              rotateY,
            }
      }
      className={`showcase-motion-wrap ${item.className}`}
    >
      <Link href={item.href} prefetch={false} className="showcase-card spotlight-surface">
        <Image
          src={item.src}
          alt={item.alt}
          width={800}
          height={450}
          sizes="(min-width: 1024px) 520px, (min-width: 640px) 44vw, 85vw"
          priority={item.priority}
        />
        <span>
          <span>
            {item.lead} <strong>{item.title}</strong>
          </span>
          <span className="showcase-card-arrow inline-flex items-center gap-1">
            Case study
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </motion.div>
  )
}

export default function HeroShowcase() {
  return (
    <div className="hero-showcase hero-stagger-6" aria-label="Recent work">
      {showcaseItems.map((item) => (
        <InteractiveShowcaseCard key={item.title} item={item} />
      ))}
    </div>
  )
}
