'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { ModeToggle } from '../theme-toggle'
import { ScrollProgressBar } from '@/components/motion/MotionPrimitives'

const routes = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/edu', label: 'Education' },
]

export default function MainNav({ className = '' }: { className?: string }) {
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()

  return (
    <header className={`site-header ${className}`}>
      <ScrollProgressBar />
      <nav aria-label="Main navigation" className="site-navigation">
        <Link href="/" aria-label="Zeddin home" className="wordmark">
          <span className="hidden sm:inline">ezzeddin.</span>
          <span className="sm:hidden">e.</span>
        </Link>
        <div className="navigation-links">
          {routes.map((route) => {
            const active =
              route.href === '/'
                ? pathname === '/'
                : pathname.startsWith(route.href)

            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={active ? 'page' : undefined}
                className={active ? 'navigation-active' : ''}
              >
                {route.label}
                {active && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-active-underline'}
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[var(--blue)]"
                  />
                )}
              </Link>
            )
          })}
          <ModeToggle />
        </div>
      </nav>
    </header>
  )
}
