import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import HeroShowcase from './HeroShowcase'

export default function IntroLogic() {
  return (
    <section className="portfolio-hero" aria-labelledby="intro-title">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="section-shell hero-copy">
        <p className="hero-eyebrow hero-stagger-1">Mohammad Ezzeddin Pratama</p>
        <h1 id="intro-title" className="hero-stagger-2">
          Curiosity meets
          <br />
          <span className="hero-gradient">engineering.</span>
        </h1>
        <p className="hero-description hero-stagger-3">
          Software engineer. Always a student.
          <br />
          Building thoughtful systems, from Earth to the Moon.
        </p>
        <div className="hero-actions hero-stagger-4">
          <a href="#projects" className="button-primary group">
            <span>Explore my work</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/mohammad-ezzeddin-pratama"
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary group"
          >
            <span>Let&apos;s connect</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
        <div className="hero-context hero-stagger-5">
          <span className="hero-context-pill">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Software Engineer Intern at RIS
          </span>
          <span className="hero-context-pill">Information Systems at BINUS</span>
          <a
            href="/CV ATS 2025 Mohammad Ezzeddin Pratama.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-context-pill hover:text-[var(--blue)]"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
            Resume
            <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
          </a>
        </div>
        <HeroShowcase />
      </div>
    </section>
  )
}
