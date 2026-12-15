import { ArrowUpRight } from 'lucide-react'
import { CERTIFICATION_GROUPS } from '@/common/constants/certifications'
import { RevealOnScroll } from '@/components/motion/MotionPrimitives'
import CertificationCard from './CertificationCard'
import CopyCredentialButton from './CopyCredentialButton'

const topics: Record<number, string> = {
  2026: 'New frontiers. AI and exploration.',
  2025: 'Engineering in practice.',
  2024: 'Building the foundations.',
}

export function TimelineDemo() {
  return (
    <div className="certification-timeline">
      {CERTIFICATION_GROUPS.map((group) => (
        <section
          key={group.year}
          className="certification-year"
          aria-labelledby={`year-${group.year}`}
        >
          <RevealOnScroll className="year-heading">
            <div className="flex items-baseline gap-3">
              <h2 id={`year-${group.year}`}>{group.year}</h2>
              <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
                {group.items.length} credential{group.items.length === 1 ? '' : 's'}
              </span>
            </div>
            <p>{topics[group.year]}</p>
          </RevealOnScroll>

          <ul
            className={`certification-grid ${
              group.year === 2026 ? 'certifications-latest' : ''
            }`}
          >
            {group.items.map((item, idx) => (
              <CertificationCard
                key={item.title}
                index={idx}
                className={
                  item.issuer.startsWith('NASA') ? 'nasa-certification' : ''
                }
              >
                <div className="certificate-brand" aria-hidden="true">
                  {item.issuer.startsWith('NASA') ? (
                    <span className="nasa-mark">NASA</span>
                  ) : item.issuer === 'DeepLearning.AI' ? (
                    <span className="deeplearning-mark">
                      DeepLearning<span>.AI</span>
                    </span>
                  ) : (
                    <span className="issuer-mark">
                      {item.issuer === 'Forage' ? 'Forage' : 'Dicoding'}
                    </span>
                  )}
                </div>

                <p className="certificate-type">
                  {item.issuer.startsWith('NASA')
                    ? 'SPACE & SCIENTIFIC SYSTEMS'
                    : item.issuer === 'DeepLearning.AI'
                      ? 'ARTIFICIAL INTELLIGENCE'
                      : 'PROFESSIONAL DEVELOPMENT'}
                </p>
                <h3>{item.title}</h3>
                <p className="certificate-issuer">{item.issuer}</p>
                <p className="certificate-date">
                  Issued {item.issued}
                  {item.expires ? ` · Expires ${item.expires}` : ''}
                </p>

                {item.description && (
                  <p className="certificate-description">{item.description}</p>
                )}

                {item.skills.length > 0 && (
                  <ul aria-label="Skills" className="certificate-skills">
                    {item.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                )}

                <div className="certificate-bottom">
                  {item.credentialId && (
                    <details className="credential-details">
                      <summary>Credential details</summary>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <p className="!mt-0">
                          Credential ID:{' '}
                          <code className="rounded bg-[var(--canvas)] px-1.5 py-0.5 text-xs text-[var(--ink)]">
                            {item.credentialId}
                          </code>
                        </p>
                        <CopyCredentialButton value={item.credentialId} />
                      </div>
                    </details>
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="credential-link group"
                    >
                      <span>{item.linkLabel ?? 'Show credential'}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </CertificationCard>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
