'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'

interface ProjectGalleryClientProps {
  title: string
  images: string[]
}

export default function ProjectGalleryClient({
  title,
  images,
}: ProjectGalleryClientProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const close = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    )
  }, [images.length])

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    )
  }, [images.length])

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') showPrev()
      else if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, close, showNext, showPrev])

  const galleryImages = images.slice(1)

  return (
    <>
      <div className="group relative mt-8 aspect-video overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--canvas)] shadow-sm">
        {!heroLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-neutral-200/70 dark:bg-neutral-800/60"
          />
        )}
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`Open ${title} preview in fullscreen gallery`}
          className="relative block h-full w-full cursor-zoom-in text-left"
        >
          <Image
            src={images[0]}
            alt={`${title} project overview`}
            fill
            sizes="(min-width: 1024px) 960px, 95vw"
            priority
            onLoad={() => setHeroLoaded(true)}
            className={`object-contain transition-all duration-500 group-hover:scale-[1.015] ${
              heroLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            Click to expand
          </span>
        </button>
      </div>

      {galleryImages.length > 0 && (
        <section aria-label="Project gallery" className="mt-12">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
              Interface &amp; Screenshots
            </h2>
            <span className="text-xs font-medium text-[var(--muted)]">
              {galleryImages.length} more screen{galleryImages.length === 1 ? '' : 's'} · Click to inspect
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {galleryImages.map((url, index) => {
              const fullIndex = index + 1
              return (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveIndex(fullIndex)}
                  aria-label={`Inspect ${title} screenshot ${fullIndex + 1}`}
                  className="group relative aspect-video overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--canvas)] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--blue)]/40 hover:shadow-lg"
                >
                  <Image
                    src={url}
                    alt={`${title} screenshot ${fullIndex + 1}`}
                    fill
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 45vw, 95vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    {fullIndex + 1} / {images.length}
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      )}

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image viewer`}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col items-center"
            >
              <div className="mb-3 flex w-full items-center justify-between text-white/90">
                <span className="text-sm font-medium">
                  {title} · {activeIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close image viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <motion.div
                key={activeIndex}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl"
              >
                <Image
                  src={images[activeIndex]}
                  alt={`${title} screenshot ${activeIndex + 1}`}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </motion.div>

              {images.length > 1 && (
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <div className="flex max-w-[65vw] gap-1.5 overflow-x-auto px-1 py-1">
                    {images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? 'w-6 bg-white'
                            : 'w-2 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
