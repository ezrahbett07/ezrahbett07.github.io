import type { Project } from '../data/projects'

export default function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group block border-b border-line py-7 transition-colors hover:bg-surface"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-start md:gap-6">
        <div className="md:col-span-1">
          <span className="font-mono text-xs text-faint">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="md:col-span-4">
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-2xl font-medium text-paper transition-colors group-hover:text-accent">
              {project.name}
            </h3>
            {project.featured && (
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                ★
              </span>
            )}
          </div>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-faint">
            {project.language}
          </p>
        </div>

        <div className="md:col-span-6">
          <p className="text-sm leading-relaxed text-muted">{project.description}</p>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
            {project.stack.map((s) => (
              <span key={s} className="font-mono text-[11px] text-faint">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-1 md:text-right">
          <span className="inline-block font-mono text-sm text-faint transition-all group-hover:translate-x-1 group-hover:text-accent">
            →
          </span>
        </div>
      </div>
    </a>
  )
}