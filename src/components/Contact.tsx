import { profile } from '../data/projects'

export default function Contact() {
  const methods = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'GitHub', value: `@${profile.handle}`, href: profile.github },
    ...(profile.whatsapp
      ? [
          {
            label: 'WhatsApp',
            value: 'Message me',
            href: `https://wa.me/${profile.whatsapp}`,
          },
        ]
      : []),
  ]

  return (
    <section id="contact" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
          <span className="text-accent">05</span>
          <span className="text-faint"> / Contact</span>
        </p>

        <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-paper md:text-6xl">
          Let&apos;s build something worth shipping.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          Open to interesting work, collaborations, and hard problems. The fastest way to reach
          me is email — I reply to everything that isn&apos;t spam.
        </p>

        <div className="mt-12 border-t border-line">
          {methods.map((m) => {
            const external = m.href.startsWith('http')
            return (
              <a
                key={m.label}
                href={m.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="group flex items-center justify-between gap-4 border-b border-line py-6 transition-colors hover:bg-surface"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    {m.label}
                  </p>
                  <p className="mt-1.5 break-all font-display text-xl text-paper transition-colors group-hover:text-accent md:text-2xl">
                    {m.value}
                  </p>
                </div>
                <span className="font-mono text-lg text-faint transition-all group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}