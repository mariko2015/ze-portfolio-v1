import type { Metadata } from 'next'
import { TimelineDemo } from '@/components/ui/timeline-demo'
import EducationYearNav from '@/components/ui/EducationYearNav'
import Footer from '../components/Footer/footer'

export const metadata: Metadata = {
  title: 'Education & Certifications',
  description:
    'Licenses and certifications in software engineering, generative AI, and data systems earned by Mohammad Ezzeddin Pratama.',
  alternates: { canonical: '/edu' },
}

export default function EducationPage() {
  return (
    <>
      <section className="education-hero section-shell">
        <p className="section-eyebrow hero-stagger-1">EDUCATION &amp; CERTIFICATIONS</p>
        <h1 className="hero-stagger-2">
          Always curious.
          <br />
          <span>Never done learning.</span>
        </h1>
        <p className="education-description hero-stagger-3">
          New perspectives. Deeper understanding.
          <br />A collection of milestones along the way.
        </p>
        <EducationYearNav />
      </section>
      <div className="certifications-section">
        <div className="section-shell">
          <TimelineDemo />
        </div>
      </div>
      <Footer />
    </>
  )
}
