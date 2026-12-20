import { previews, type Project } from '../data/projects'
import { TerminalPreview } from './TerminalPreview'

export default function ProjectCard({
  project,
  index,
  wide,
  onOpen,
}: {
  project: Project
  index: number
  wide?: boolean
  onOpen: (p: Project) => void
}) {
  const preview = previews[project.name]

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(project)
        }
      }}
      className={
        'group flex cursor-pointer flex-col border border-line bg-ink text-left transition-colors hover:border-faint focus:outline-none focus-visible:border-accent ' +
        (wide ? 'sm:col-span-2' : '')
      }
    >
      {preview && <TerminalPreview command={preview.command} lines={preview.lines} />}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl font-medium text-paper transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <span className="font-mono text-xs text-faint">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-faint">
          {project.language}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
          {project.stack.map((s) => (
            <span key={s} className="font-mono text-[11px] text-faint">
              {s}
            </span>
          ))}
        </div>

        <span className="mt-5 font-mono text-sm text-muted transition-colors group-hover:text-accent">
          View details →
        </span>
      </div>
    </div>
  )
}