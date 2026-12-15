import { Calendar, Clock, MessageSquare } from 'lucide-react'
import { formatDate } from '@/common/helpers'

interface ReaderHeaderProps {
  title: string
  comments_count?: number
  reading_time_minutes?: number
  published_at?: string
}

export default function ReaderHeader({
  title,
  comments_count = 0,
  reading_time_minutes = 1,
  published_at,
}: ReaderHeaderProps) {
  return (
    <header className="hero-stagger-1 mb-9 border-b border-[var(--line)] pb-7">
      <h1 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
        {title}
      </h1>
      <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[var(--muted)] sm:text-sm">
        {published_at && (
          <time
            dateTime={published_at}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--canvas)] px-3 py-1"
          >
            <Calendar className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
            {formatDate(published_at)}
          </time>
        )}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--canvas)] px-3 py-1">
          <Clock className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
          {reading_time_minutes} min read
        </span>
        <a
          href="#comments"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--canvas)] px-3 py-1 transition-colors hover:border-[var(--blue)]/40 hover:text-[var(--blue)]"
        >
          <MessageSquare className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
          {comments_count} comment{comments_count === 1 ? '' : 's'}
        </a>
      </div>
    </header>
  )
}
