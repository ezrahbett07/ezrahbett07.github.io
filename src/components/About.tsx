import { about } from '../data/projects'

export default function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
          <span className="text-accent">01</span>
          <span className="text-faint"> / About</span>
        </p>

        <div className="mt-8 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-paper md:text-4xl">
              A builder focused on correctness and shipping.
            </h2>
            <div className="mt-6 space-y-4">
              {about.intro.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="border-t border-line">
              {about.principles.map((pr, i) => (
                <div key={pr.title} className="border-b border-line py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-faint">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-lg text-paper">{pr.title}</h3>
                  </div>
                  <p className="mt-1 pl-7 text-sm leading-relaxed text-muted">{pr.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}