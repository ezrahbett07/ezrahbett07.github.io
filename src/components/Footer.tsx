import { profile } from '../data/projects'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-800/60 bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10 text-center md:p-14">
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
            Let&apos;s build something
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Open to interesting work, collaborations, and hard problems. The fastest way to reach
            me is email.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-transform hover:-translate-y-0.5"
              style={{ backgroundImage: 'linear-gradient(90deg,#6366f1,#a855f7)' }}
            >
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} {profile.name} · Built with React, Vite &amp; Tailwind CSS ·
          Deployed on GitHub Pages
        </p>
      </div>
    </footer>
  )
}