'use client'

import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

const emptySubscribe = () => () => {}

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const prefersReducedMotion = useReducedMotion()

  if (!mounted) {
    return <span aria-hidden="true" className="inline-block h-9 w-9" />
  }

  const isLight = resolvedTheme === 'light'

  const toggleTheme = () => {
    setTheme(isLight ? 'dark' : 'light')
  }

  return (
    <Button
      className="z-50 h-9 w-9 rounded-full bg-transparent text-[var(--ink)] transition-colors hover:bg-black/[0.06] dark:hover:bg-white/[0.1]"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isLight ? 'sun' : 'moon'}
          initial={prefersReducedMotion ? false : { opacity: 0, rotate: -24, scale: 0.85 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 24, scale: 0.85 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center"
        >
          {isLight ? (
            <>
              <Sun className="h-[15px] w-[15px]" strokeWidth={2} />
              <span className="sr-only">Switch to dark mode</span>
            </>
          ) : (
            <>
              <Moon className="h-[15px] w-[15px]" strokeWidth={2} />
              <span className="sr-only">Switch to light mode</span>
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </Button>
  )
}
