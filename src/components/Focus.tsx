import { focusAreas } from '../data/projects'

export default function Focus() {
  return (
    <section id="focus" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
          <span className="text-accent">04</span>
          <span className="text-faint"> / Focus</span>
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-paper md:text-5xl">
          Where I spend my effort
        </h2>

        <div className="mt-12 border-t border-line">
          {focusAreas.map((f, i) => (
            <div
              key={f.title}
              className="grid grid-cols-1 gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-6"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-xs text-faint">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-medium text-paper">{f.title}</h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}