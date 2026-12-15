import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { RevealOnScroll } from '@/components/motion/MotionPrimitives'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <RevealOnScroll className="footer-invitation">
          <p className="section-eyebrow">LET&apos;S MAKE SOMETHING MEANINGFUL</p>
          <h2>
            Good things start
            <br />
            with a conversation.
          </h2>
          <a href="mailto:ezzeddinpratama04@gmail.com" className="button-primary group">
            <span>Get in touch</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </RevealOnScroll>
        <div className="footer-bottom">
          <Link href="/" className="wordmark">
            ezzeddin.
          </Link>
          <p>Software. Systems. A little curiosity.</p>
          <div>
            <a
              href="https://www.linkedin.com/in/mohammad-ezzeddin-pratama/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
            <a
              href="/CV Mohammad Ezzeddin Pratama - Accenture Graduate Analyst.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
            <a href="#main-content" className="inline-flex items-center gap-1">
              Back to top
              <ArrowUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
