import { profile } from '../data/projects'

export default function Footer() {
  return (
    <footer id="contact">
      <div className="mx-auto max-w-5xl px-6 py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
          <span className="text-accent">04</span>
          <span className="text-faint"> / Contact</span>
        </p>

        <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-paper md:text-6xl">
          Let&apos;s build something worth shipping.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="border-b border-accent pb-1 font-mono text-sm text-paper transition-colors hover:text-accent"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm text-muted transition-colors hover:text-paper"
          >
            github.com/ezrahbett07 ↗
          </a>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-faint">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-[11px] text-faint">
            React · Vite · Tailwind — deployed on GitHub Pages
          </p>
        </div>
      </div>
    </footer>
  )
}