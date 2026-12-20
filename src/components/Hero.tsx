import { profile, projects } from '../data/projects'

const stats = [
  { value: String(projects.length), label: 'Shipped projects' },
  { value: '3', label: 'Languages' },
  { value: '120+', label: 'Tests passing' },
  { value: '100%', label: 'Runnable' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ backgroundImage: 'linear-gradient(90deg,#6366f1,#a855f7,#22d3ee)' }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Available for interesting work
        </p>

        <h1
          className="max-w-4xl bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl"
          style={{
            backgroundImage: 'linear-gradient(120deg,#f8fafc,#a5b4fc,#c4b5fd,#67e8f9)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          {profile.name}
        </h1>

        <p className="mt-5 max-w-2xl text-lg font-medium text-slate-300 md:text-xl">
          {profile.title}
        </p>
        <p className="mt-2 max-w-2xl text-slate-400">{profile.tagline}</p>
        <p className="mt-5 max-w-2xl leading-relaxed text-slate-400">{profile.bio}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-transform hover:-translate-y-0.5"
            style={{ backgroundImage: 'linear-gradient(90deg,#6366f1,#a855f7)' }}
          >
            View my work
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            Get in touch
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-800 px-5 py-3 text-sm font-semibold text-slate-400 transition-colors hover:border-slate-600 hover:text-slate-200"
          >
            GitHub ↗
          </a>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span
                  className="block text-3xl font-bold text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(90deg,#818cf8,#22d3ee)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                  }}
                >
                  {s.value}
                </span>
                <span className="mt-1 block text-xs text-slate-500">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}