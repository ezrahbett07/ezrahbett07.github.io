import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

const filters = ['All', 'TypeScript', 'Python', 'PowerShell']

export default function Projects() {
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? projects : projects.filter((p) => p.language === active)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-100">Shipped projects</h2>
          <p className="mt-2 text-slate-400">Live or runnable — pulled straight from my GitHub.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={
                'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ' +
                (active === f
                  ? 'bg-slate-100 text-slate-900'
                  : 'border border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200')
              }
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  )
}