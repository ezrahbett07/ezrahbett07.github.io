import { skills } from '../data/projects'

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
          <span className="text-accent">02</span>
          <span className="text-faint"> / Skills</span>
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-paper md:text-5xl">
          The stack
        </h2>

        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="bg-ink p-7">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                {group}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {items.map((s) => (
                  <li key={s} className="font-display text-lg text-paper">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}