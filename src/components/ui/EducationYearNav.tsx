'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const years = [2026, 2025, 2024] as const

export default function EducationYearNav() {
  const [activeYear, setActiveYear] = useState<number>(2026)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const sections = years
      .map((year) => document.getElementById(`year-${year}`))
      .filter((el): el is HTMLElement => el !== null)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]?.target.id) {
          const parsed = Number(visible[0].target.id.replace('year-', ''))
          if (!Number.isNaN(parsed)) setActiveYear(parsed)
        }
      },
      { rootMargin: '-18% 0px -60% 0px', threshold: 0.05 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Certification years" className="year-navigation hero-stagger-4">
      {years.map((year) => {
        const isActive = activeYear === year
        return (
          <a
            key={year}
            href={`#year-${year}`}
            onClick={() => setActiveYear(year)}
            aria-current={isActive ? 'location' : undefined}
            className={`year-navigation-item ${isActive ? 'is-active' : ''}`}
          >
            {isActive && (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : 'edu-year-pill'}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                className="year-navigation-pill"
              />
            )}
            {year}
          </a>
        )
      })}
    </nav>
  )
}
