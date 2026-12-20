import { profile, projects } from '../data/projects'

const stats = [
  { value: String(projects.length), label: 'Shipped' },
  { value: '3', label: 'Languages' },
  { value: '120+', label: 'Tests green' },
  { value: '100%', label: 'Runnable' },
]

export default function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 pt-28 pb-20 md:pt-36 md:pb-28">
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
          Full-Stack Developer · AI Tooling
        </p>

        <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.04] tracking-tight text-paper md:text-7xl">
          I build tools
          <br />
          developers actually
          <br />
          use<span className="text-accent">.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted">
          {profile.bio}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#work" className="group font-mono text-sm text-paper">
            <span className="border-b border-accent pb-1">View selected work</span>
            <span className="ml-2 inline-block text-accent transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-sm text-muted transition-colors hover:text-paper"
          >
            {profile.email}
          </a>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink p-5">
              <dd className="font-display text-3xl font-medium text-paper">{s.value}</dd>
              <dt className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-faint">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}