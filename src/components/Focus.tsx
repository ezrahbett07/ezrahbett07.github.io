import { focusAreas } from '../data/projects'

export default function Focus() {
  return (
    <section id="focus" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-100">Focus areas</h2>
      <p className="mt-2 text-slate-400">Where I spend my effort.</p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {focusAreas.map((f, i) => (
          <div
            key={f.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-colors hover:border-slate-700"
          >
            <span
              className="text-sm font-bold text-transparent"
              style={{
                backgroundImage: 'linear-gradient(90deg,#818cf8,#22d3ee)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-slate-100">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}