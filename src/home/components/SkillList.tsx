import { Layers, Server, Sparkles } from 'lucide-react'
import { RevealOnScroll } from '@/components/motion/MotionPrimitives'

const capabilities = [
  {
    title: 'Interfaces that feel right.',
    category: 'WEB & MOBILE',
    description: 'Thoughtful experiences for the browser and the device in your hand.',
    tools: ['Next.js', 'React Native', 'TypeScript', 'Tailwind CSS', 'Expo'],
    Icon: Layers,
  },
  {
    title: 'Strong beneath the surface.',
    category: 'BACKEND & DATA',
    description: 'APIs, services, and data pipelines that connect every part of a product.',
    tools: ['Go', 'Node.js', 'Java', 'PostgreSQL', 'Supabase', 'Docker'],
    Icon: Server,
  },
  {
    title: 'Room for intelligence.',
    category: 'AI & INTEGRATION',
    description: 'Turning data and AI services into useful, practical product experiences.',
    tools: ['Bright Data', 'Generative AI', 'RAG', 'API Integration', 'Gemini AI'],
    Icon: Sparkles,
  },
]

export default function SkillList() {
  return (
    <section className="capabilities-section" aria-label="Technical capabilities">
      <div className="section-shell">
        <RevealOnScroll className="section-intro">
          <div>
            <p className="section-eyebrow">THE TOOLKIT</p>
            <h2>
              Different layers.
              <br />
              One connected experience.
            </h2>
          </div>
          <p>
            From the first interaction
            <br className="hidden sm:block" /> to the systems behind it.
          </p>
        </RevealOnScroll>
        <div className="capabilities-grid">
          {capabilities.map((item, idx) => {
            const Icon = item.Icon
            return (
              <RevealOnScroll key={item.category} delay={idx * 0.08} className="h-full">
                <article className="capability h-full">
                  <p className="project-kicker inline-flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
                    <span>{item.category}</span>
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="tool-list">
                    {item.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </article>
              </RevealOnScroll>
            )
          })}
        </div>
      </div>
    </section>
  )
}
