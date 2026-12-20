import { skills } from '../data/projects'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-100">Skills</h2>
      <p className="mt-2 text-slate-400">The stack I reach for most.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div
            key={group}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
          >
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
              {group}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-slate-700/70 bg-slate-800/40 px-3 py-1.5 text-sm text-slate-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}