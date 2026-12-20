import { languageColor, type Project } from '../data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const dot = languageColor[project.language] ?? '#8b949e'

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-slate-600 hover:bg-slate-900/70 hover:shadow-xl hover:shadow-indigo-500/5"
    >
      {project.featured && (
        <span className="absolute right-4 top-4 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
          Featured
        </span>
      )}

      <div className="mb-3 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dot }} />
        <span className="text-xs text-slate-500">{project.language}</span>
      </div>

      <h3 className="text-lg font-semibold text-slate-100 transition-colors group-hover:text-white">
        {project.name}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md bg-slate-800/60 px-2 py-0.5 text-[11px] text-slate-400"
          >
            {s}
          </span>
        ))}
      </div>

      <span className="mt-4 text-sm font-medium text-indigo-400 opacity-0 transition-opacity group-hover:opacity-100">
        View repo →
      </span>
    </a>
  )
}