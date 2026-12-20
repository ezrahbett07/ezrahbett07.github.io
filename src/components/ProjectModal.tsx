import { useEffect, useRef } from 'react'
import { previews, highlights, type Project } from '../data/projects'
import { TerminalPreview } from './TerminalPreview'

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const preview = previews[project.name]
  const hl = highlights[project.name]

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null

    const getFocusable = () =>
      Array.from(
        ref.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement as HTMLElement | null
      if (e.shiftKey) {
        if (active === first || !ref.current?.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !ref.current?.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="overlay-in fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pm-title"
    >
      <div
        ref={ref}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="modal-in relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-line bg-ink outline-none"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ink px-5 py-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
            {project.language}
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            className="font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            ✕ <span className="ml-1 text-faint">esc</span>
          </button>
        </div>

        <div className="p-6 md:p-8">
          <h2
            id="pm-title"
            className="font-display text-3xl font-medium text-paper md:text-4xl"
          >
            {project.name}
          </h2>

          {preview && (
            <div className="mt-6 border border-line">
              <TerminalPreview command={preview.command} lines={preview.lines} />
            </div>
          )}

          <p className="mt-6 text-base leading-relaxed text-muted">{project.description}</p>

          {hl && hl.length > 0 && (
            <ul className="mt-6 space-y-2.5">
              {hl.map((h, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="font-mono text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="border border-line px-2.5 py-1 font-mono text-[11px] text-faint"
              >
                {s}
              </span>
            ))}
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-2 border border-accent px-5 py-3 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-ink"
          >
            View on GitHub
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </div>
  )
}