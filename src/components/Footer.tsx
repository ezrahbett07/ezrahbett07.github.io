import { profile } from '../data/projects'

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-faint">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-[11px] text-faint">
            React · Vite · Tailwind CSS — deployed on GitHub Pages
          </p>
        </div>
      </div>
    </footer>
  )
}