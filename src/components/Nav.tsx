import { useState } from 'react'
import { profile } from '../data/projects'
import { FiMail, FiGithub, FiMessageSquare, FiMenu, FiX } from 'react-icons/fi'

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#focus', label: 'Focus' },
  { href: '#cv', label: 'CV' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-7 w-7 place-items-center border border-line font-mono text-xs font-bold text-accent">e7</span>
          <span className="font-mono text-sm font-medium text-paper">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="hidden font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-paper sm:inline"
            title="Email"
          >
            <FiMail className="h-4 w-4" />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hidden font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-paper sm:inline"
          >
            GitHub ↗
          </a>

          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="hidden font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-paper sm:inline"
            title="WhatsApp"
          >
            <FiMessageSquare className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-9 w-9 place-items-center border border-line text-paper transition-colors hover:border-faint md:hidden"
          >
            {open ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-ink md:hidden">
          <div className="mx-auto flex max-w-5xl flex-col px-6 py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3.5 font-mono text-[12px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-paper"
              >
                {l.label}
              </a>
            ))}
<a
            href={`mailto:${profile.email}`}
            onClick={() => setOpen(false)}
            className="py-3.5 font-mono text-[12px] uppercase tracking-[0.15em] text-accent"
            title="Email"
          >
            <FiMail className="h-4 w-4" /> Email
          </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="py-3.5 font-mono text-[12px] uppercase tracking-[0.15em] text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="py-3.5 font-mono text-[12px] uppercase tracking-[0.15em] text-accent"
              title="WhatsApp"
            >
              <FiMessageSquare className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}