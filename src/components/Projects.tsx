import { projects, profile } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const selected = projects.filter((p) => p.featured)
  const hidden = projects.length - selected.length

  return (
    <section id="work" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
            <span className="text-accent">01</span>
            <span className="text-faint"> / Work</span>
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-paper md:text-5xl">
            Selected projects
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            A curated few — the tools I&apos;m proudest of. {hidden} more live on GitHub.
          </p>
        </div>

        <div className="border-t border-line">
          {selected.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="group mt-8 inline-block font-mono text-sm text-muted transition-colors hover:text-paper"
        >
          <span className="border-b border-line pb-1 transition-colors group-hover:border-accent">
            View all {projects.length} repositories
          </span>
          <span className="ml-2 inline-block text-accent transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  )
}