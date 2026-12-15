import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Users,
  Wrench,
} from 'lucide-react'
import { cards } from '@/components/blocks/ui/expandable-card-data'
import { RevealOnScroll } from '@/components/motion/MotionPrimitives'
import Footer from '../Footer/footer'
import ProjectGalleryClient from './ProjectGalleryClient'

const sortedCards = [...cards].sort((a, b) => b.id - a.id)

export default function CardDetail({ id }: { id?: string | null }) {
  const normalizedId = (() => {
    if (!id) return id
    try {
      return decodeURIComponent(id)
    } catch {
      return id
    }
  })()
  const cardIndex = sortedCards.findIndex((item) => item.title === normalizedId)
  if (cardIndex === -1) notFound()

  const card = sortedCards[cardIndex]
  const prevCard = cardIndex > 0 ? sortedCards[cardIndex - 1] : null
  const nextCard =
    cardIndex < sortedCards.length - 1 ? sortedCards[cardIndex + 1] : null

  const toolsList = card.tools
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  const validSource =
    card.ctaLink &&
    !card.ctaLink.includes('github.com/user/') &&
    !/^https:\/\/github\.com\/ezzeddinp\/?$/.test(card.ctaLink)

  return (
    <>
      <article className="project-detail mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <Link href="/#projects" className="detail-back">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to projects</span>
        </Link>

        <header className="mt-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--muted)]">
            <span className="rounded-full border border-[var(--line)] bg-[var(--canvas)] px-3 py-1 text-[var(--ink)]">
              {card.role}
            </span>
            <span className="rounded-full border border-[var(--line)] bg-[var(--canvas)] px-3 py-1">
              {card.duration}
            </span>
          </div>

          <h1 className="mb-4 mt-5 text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl">
            {card.title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            {card.description}
          </p>

          {validSource && (
            <div className="mt-6">
              <a
                href={card.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary group"
              >
                <span>{card.ctaDescriptionLink || 'View project source'}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          )}
        </header>

        <ProjectGalleryClient title={card.title} images={card.images} />

        <RevealOnScroll className="my-10 max-w-3xl text-base leading-8 text-neutral-700 dark:text-neutral-300">
          {card.content()}
        </RevealOnScroll>

        <RevealOnScroll>
          <dl className="detail-facts grid gap-7 rounded-3xl p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <Briefcase className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
                Role
              </dt>
              <dd className="mt-2 text-base font-medium leading-relaxed text-[var(--ink)]">
                {card.role}
              </dd>
            </div>
            <div>
              <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <Calendar className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
                Duration
              </dt>
              <dd className="mt-2 text-base font-medium leading-relaxed text-[var(--ink)]">
                {card.duration}
              </dd>
            </div>
            <div>
              <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <Users className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
                Collaborators
              </dt>
              <dd className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                {card.collaborators}
              </dd>
            </div>
            <div>
              <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <Wrench className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
                Tools &amp; Stack
              </dt>
              <dd className="mt-2.5 flex flex-wrap gap-2">
                {toolsList.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]"
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </RevealOnScroll>

        {(prevCard || nextCard) && (
          <nav
            aria-label="Browse other projects"
            className="mt-12 grid gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-2"
          >
            {prevCard ? (
              <Link
                href={`/experience-detail/${encodeURIComponent(prevCard.title)}`}
                prefetch={false}
                className="group flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)]/40 hover:shadow-md"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  Previous project
                </span>
                <span className="mt-1.5 text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--blue)]">
                  {prevCard.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextCard && (
              <Link
                href={`/experience-detail/${encodeURIComponent(nextCard.title)}`}
                prefetch={false}
                className="group flex flex-col items-end rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)]/40 hover:shadow-md"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                  Next project
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--blue)]">
                  {nextCard.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>
      <Footer />
    </>
  )
}
