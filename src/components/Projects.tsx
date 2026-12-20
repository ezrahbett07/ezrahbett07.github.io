import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

const filters = ['All', 'TypeScript', 'Python', 'PowerShell']

export default function Projects() {
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? projects : projects.filter((p) => p.language === active)

  return (
    <section id="work" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
              <span className="text-accent">01</span>
              <span className="text-faint"> / Work</span>
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-paper md:text-5xl">
              Selected projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={
                  'font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ' +
                  (active === f ? 'text-paper' : 'text-faint hover:text-muted')
                }
              >
                {f}
                {active === f && <span className="ml-1 text-accent">_</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-line">
          {shown.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}