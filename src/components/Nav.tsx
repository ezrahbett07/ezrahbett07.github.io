import { profile } from '../data/projects'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#focus', label: 'Focus' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 font-semibold">
          <span
            className="grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg,#6366f1,#a855f7,#22d3ee)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              border: '1px solid rgba(148,163,184,0.2)',
            }}
          >
            e7
          </span>
          <span className="text-slate-200">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 transition-colors hover:text-slate-100"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
        >
          GitHub
        </a>
      </nav>
    </header>
  )
}