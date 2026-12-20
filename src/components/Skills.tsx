import { skills } from '../data/projects'
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiGit,
  SiGithubactions,
  SiReact,
  SiNextdotjs,
  SiWebgl,
  SiAnthropic,
  SiPostman,
  SiVite,
  SiVitest,
  SiEslint,
  SiPrettier,
  SiTailwindcss,
  SiPrisma,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

const icons: Record<string, IconType> = {
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  Git: SiGit,
  'GitHub Actions': SiGithubactions,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Canvas / WebGL': SiWebgl,
  'LLM APIs': SiAnthropic,
  'REST APIs': SiPostman,
  Vite: SiVite,
  Vitest: SiVitest,
  ESLint: SiEslint,
  Prettier: SiPrettier,
  'Tailwind CSS': SiTailwindcss,
  Prisma: SiPrisma,
}

// Brand colors. Next.js + Prisma are dark brands → rendered in paper so they
// stay visible on the near-black background.
const brand: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Python: '#3776AB',
  Git: '#F05033',
  'GitHub Actions': '#2088FF',
  React: '#61DAFB',
  'Next.js': '#E9E7E2',
  'Canvas / WebGL': '#94A3B8',
  'LLM APIs': '#D97757',
  'REST APIs': '#FF6C37',
  Vite: '#646CFF',
  Vitest: '#6E9F18',
  ESLint: '#6D5BD0',
  Prettier: '#F7B93E',
  'Tailwind CSS': '#38BDF8',
  Prisma: '#E9E7E2',
}

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em]">
          <span className="text-accent">03</span>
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
              <ul className="mt-5 space-y-3.5">
                {items.map((name) => {
                  const Icon = icons[name]
                  return (
                    <li key={name} className="flex items-center gap-3">
                      {Icon ? (
                        <Icon
                          className="h-5 w-5 shrink-0"
                          style={{ color: brand[name] }}
                        />
                      ) : (
                        <span className="h-5 w-5 shrink-0" />
                      )}
                      <span className="font-display text-lg text-paper">{name}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}