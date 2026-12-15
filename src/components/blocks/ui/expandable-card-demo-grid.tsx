'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cards } from './expandable-card-data'
import {
  RevealOnScroll,
  SpotlightSurface,
} from '@/components/motion/MotionPrimitives'

const projects = [...cards].sort((a, b) => b.id - a.id)

const featured: Record<
  number,
  {
    label: string
    subtitle: string
    summary: string
    focus: string
    category: 'backend' | 'product'
  }
> = {
  11: {
    label: 'NASA SPACE APPS CHALLENGE',
    subtitle: 'Mission planning. Beyond Earth.',
    summary:
      'Go API gateway, scientific services, and lunar terrain data. Connected with care.',
    focus: 'Backend engineering',
    category: 'backend',
  },
  10: {
    label: '1ST PLACE · FEATHERLESS AI TRACK',
    subtitle: 'Know the market. Before you build.',
    summary:
      'From web data to actionable insight. 1st Place among 766 teams at Bright Data UNLOCKED.',
    focus: 'Data & AI',
    category: 'backend',
  },
}

const filters = [
  { id: 'all', label: 'All work', count: projects.length },
  { id: 'backend', label: 'Backend & Data', count: 2 },
  { id: 'product', label: 'Product & Mobile', count: 2 },
] as const

type FilterId = (typeof filters)[number]['id']

function getProjectCategory(id: number): 'backend' | 'product' {
  return featured[id]?.category ?? 'product'
}

export default function ProjectList() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')
  const prefersReducedMotion = useReducedMotion()

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((card) => getProjectCategory(card.id) === activeFilter)

  return (
    <section id="projects" aria-label="Selected projects" className="work-section">
      <div className="section-shell">
        <RevealOnScroll className="section-intro">
          <div>
            <p className="section-eyebrow">SELECTED WORK</p>
            <h2>Built with purpose.</h2>
          </div>
          <div className="flex flex-col items-start gap-5 sm:items-end">
            <p className="text-[var(--muted)] sm:text-right">
              A closer look at the ideas I&apos;ve
              <br className="hidden sm:block" /> helped turn into working software.
            </p>
            <div
              role="group"
              aria-label="Filter projects by focus"
              className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-sm"
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    aria-pressed={isActive}
                    className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 sm:text-[13px] ${
                      isActive
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : 'project-filter-pill'
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--line)] bg-[var(--canvas)] shadow-sm"
                      />
                    )}
                    <span>{filter.label}</span>
                    <span className="text-[11px] opacity-65">{filter.count}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </RevealOnScroll>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={activeFilter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="projects-grid"
          >
            {visibleProjects.map((card, index) => {
              const feature = featured[card.id]
              const topTools = card.tools
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean)
                .slice(0, 4)

              return (
                <li
                  key={card.id}
                  className={`project-tile ${feature ? 'project-featured' : ''}`}
                >
                  <RevealOnScroll delay={index * 0.05} className="h-full">
                    <SpotlightSurface className="h-full rounded-[24px]">
                      <Link
                        href={`/experience-detail/${encodeURIComponent(card.title)}`}
                        prefetch={false}
                        className="project-tile-link"
                      >
                        {feature && (
                          <div className="project-feature-copy">
                            <p className="project-kicker">{feature.label}</p>
                            <h3>{card.title}</h3>
                            <p className="project-feature-subtitle">
                              {feature.subtitle}
                            </p>
                          </div>
                        )}
                        <div className="project-image">
                          <Image
                            src={card.images[0]}
                            alt={`${card.title} project preview`}
                            fill
                            sizes="(min-width: 1200px) 540px, (min-width: 768px) 44vw, 90vw"
                            className="object-cover"
                          />
                        </div>
                        <div className="project-tile-copy">
                          {!feature && (
                            <>
                              <p className="project-date">{card.duration}</p>
                              <h3>{card.title}</h3>
                            </>
                          )}
                          <p className="project-description">
                            {feature ? feature.summary : card.description}
                          </p>
                          <div
                            className="project-stack-pills"
                            aria-label="Technologies used"
                          >
                            {topTools.map((tool) => (
                              <span key={tool} className="project-stack-pill">
                                {tool}
                              </span>
                            ))}
                          </div>
                          <div className="project-tile-footer">
                            <span>{feature ? feature.focus : card.role}</span>
                            <span className="project-discover">
                              Explore project
                              <ArrowRight
                                className="project-discover-arrow h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </SpotlightSurface>
                  </RevealOnScroll>
                </li>
              )
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  )
}
