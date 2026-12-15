'use client'

import { BsGrid as GridIcon, BsListUl as ListIcon } from 'react-icons/bs'
import { LuSearch as SearchIcon, LuX as ClearIcon } from 'react-icons/lu'
import { motion, useReducedMotion } from 'framer-motion'

import SectionHeading from '@/common/components/elements/SectionHeading'

import ViewOptions from './ViewOptions'

interface BlogListHeaderProps {
  viewOption: 'grid' | 'list'
  setViewOption: (option: 'grid' | 'list') => void
  searchTerm: string
  onSearchChange: (value: string) => void
  selectedTag: string
  onTagChange: (tag: string) => void
  popularTags: string[]
  resultCount: number
  totalCount: number
  isMobile: boolean
}

export default function BlogListHeader({
  viewOption,
  setViewOption,
  searchTerm,
  onSearchChange,
  selectedTag,
  onTagChange,
  popularTags,
  resultCount,
  totalCount,
  isMobile,
}: BlogListHeaderProps) {
  const prefersReducedMotion = useReducedMotion()

  const trimmedSearch = searchTerm.trim()
  const baseLabel = resultCount === 1 ? 'article' : 'articles'
  const resultLabel = trimmedSearch
    ? `Showing ${resultCount} ${baseLabel} for “${trimmedSearch}”`
    : selectedTag !== 'all'
      ? `Showing ${resultCount} ${baseLabel} tagged #${selectedTag}`
      : `${totalCount} ${totalCount === 1 ? 'article' : 'articles'} available`

  return (
    <div className="mt-6 flex w-full flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left shadow-sm sm:p-5">
      <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <SectionHeading title="Latest Articles" className="!text-2xl sm:!text-3xl !text-[var(--ink)]" />
          <p className="text-sm text-[var(--muted)]">{resultLabel}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3">
          <label className="relative flex w-full items-center sm:w-72 md:w-80">
            <SearchIcon
              size={17}
              className="pointer-events-none absolute left-3.5 text-[var(--muted)]"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search articles, keywords, tags..."
              aria-label="Search blog posts"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--canvas)] py-2.5 pl-10 pr-9 text-sm text-[var(--ink)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--blue)] focus:bg-[var(--surface)] focus:ring-2 focus:ring-[var(--blue)]/25"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 rounded-full p-1 text-[var(--muted)] transition-colors hover:bg-black/[0.06] hover:text-[var(--ink)] dark:hover:bg-white/[0.08]"
              >
                <ClearIcon size={15} />
              </button>
            )}
          </label>

          {!isMobile && (
            <div className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--canvas)] p-1">
              <ViewOptions
                option={viewOption}
                setViewOption={setViewOption}
                type="list"
                icon={<ListIcon size={19} className="p-0.5" />}
                label="Switch to list view"
              />
              <ViewOptions
                option={viewOption}
                setViewOption={setViewOption}
                type="grid"
                icon={<GridIcon size={19} className="p-0.5" />}
                label="Switch to grid view"
              />
            </div>
          )}
        </div>
      </div>

      {popularTags.length > 0 && (
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="flex flex-wrap items-center gap-1.5 border-t border-[var(--line)] pt-3.5"
        >
          {['all', ...popularTags].map((tag) => {
            const isActive = selectedTag === tag
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onTagChange(tag)}
                aria-pressed={isActive}
                className={`relative z-10 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'blog-tag-pill'}
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--line)] bg-[var(--canvas)] shadow-sm"
                  />
                )}
                {tag === 'all' ? 'All topics' : `#${tag}`}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
