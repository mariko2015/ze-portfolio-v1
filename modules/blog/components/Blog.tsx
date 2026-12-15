'use client'

import clsx from 'clsx'
import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import EmptyState from '@/common/components/elements/EmptyState'
import { BlogItem } from '@/common/types/blog'

import { useBlogView } from '../../../stores/blog-view'
import useIsMobile from '../../../hooks/useIsMobile'

import BlogCard from './BlogCard'
import BlogListHeader from './BlogListHeader'

export default function Blog({ blogs }: { blogs: BlogItem[] }) {
  const isMobile = useIsMobile()
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [selectedTag, setSelectedTag] = useState<string>('all')
  const { viewOption, setViewOption } = useBlogView()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    void useBlogView.persist.rehydrate()
  }, [])

  const handleViewChange = (option: 'grid' | 'list') => {
    setViewOption(option)
  }

  const popularTags = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const blog of blogs) {
      if (!Array.isArray(blog.tag_list)) continue
      for (const rawTag of blog.tag_list) {
        const tag = rawTag.trim().toLowerCase()
        if (!tag) continue
        counts[tag] = (counts[tag] ?? 0) + 1
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([tag]) => tag)
  }, [blogs])

  const normalizedSearch = searchTerm.trim().toLowerCase()
  const deferredSearchTerm = useDeferredValue(normalizedSearch)

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog: BlogItem) => {
      const blogTags = Array.isArray(blog.tag_list)
        ? blog.tag_list.map((t) => t.toLowerCase())
        : []

      if (selectedTag !== 'all' && !blogTags.includes(selectedTag)) {
        return false
      }

      if (!deferredSearchTerm) {
        return true
      }

      const title = blog.title?.toLowerCase() || ''
      const description = blog.description?.toLowerCase() || ''
      const tags = blogTags.join(' ')
      return (
        title.includes(deferredSearchTerm) ||
        description.includes(deferredSearchTerm) ||
        tags.includes(deferredSearchTerm)
      )
    })
  }, [blogs, deferredSearchTerm, selectedTag])

  const resolvedViewOption: 'grid' | 'list' = isMobile
    ? 'grid'
    : viewOption === 'list'
      ? 'list'
      : 'grid'

  const itemsWrapperClass = clsx(
    'blog-results w-full',
    resolvedViewOption === 'list' ? 'blog-results-list' : 'blog-results-grid'
  )

  const header = (
    <BlogListHeader
      viewOption={resolvedViewOption}
      setViewOption={handleViewChange}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      selectedTag={selectedTag}
      onTagChange={setSelectedTag}
      popularTags={popularTags}
      resultCount={filteredBlogs.length}
      totalCount={blogs.length}
      isMobile={isMobile}
    />
  )

  if (!blogs.length) {
    return (
      <div className="space-y-8">
        {header}
        <EmptyState message="No articles available yet." />
      </div>
    )
  }

  if (!filteredBlogs.length) {
    return (
      <div className="space-y-8">
        {header}
        <EmptyState
          message={
            searchTerm.trim()
              ? `We couldn't find any articles matching “${searchTerm.trim()}”. Try another keyword or tag.`
              : `No articles found for #${selectedTag}.`
          }
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {header}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${resolvedViewOption}-${selectedTag}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className={itemsWrapperClass}
        >
          {filteredBlogs.map((item: BlogItem) => (
            <div key={item.id} className="group h-full">
              <BlogCard view={resolvedViewOption} {...item} />
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
