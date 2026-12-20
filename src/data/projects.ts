export interface Project {
  name: string
  description: string
  language: string
  url: string
  stack: string[]
  featured?: boolean
}

export const profile = {
  name: 'ezrahbett07',
  title: 'Full-Stack Developer & AI Tooling Specialist',
  tagline: 'Building production tools with test-driven correctness',
  bio: 'I build production software with a focus on correctness, testing, and AI-assisted development. Everything below is live or runnable — no tutorial clones.',
  email: 'ezrahbett07@gmail.com',
  github: 'https://github.com/ezrahbett07',
}

export const projects: Project[] = [
  {
    name: 'forge',
    description:
      'Terminal coding agent powered by Claude. A seven-tool agent loop that reads files, edits them, runs your tests, and shows the diff — streaming tool-call by tool-call.',
    language: 'TypeScript',
    url: 'https://github.com/ezrahbett07/forge',
    stack: ['TypeScript', 'Anthropic SDK', 'Node'],
    featured: true,
  },
  {
    name: 'cdex',
    description:
      'Terminal-first dev copilot with an NVIDIA/Ollama brain. Voice I/O, guarded file & shell tools, a chat window, and a pet-doll desktop companion.',
    language: 'Python',
    url: 'https://github.com/ezrahbett07/cdex',
    stack: ['Python', 'NVIDIA NIM', 'Ollama', 'Tkinter'],
    featured: true,
  },
  {
    name: 'repo-mri',
    description:
      'Local-first repository intelligence: churn hotspots, dependency graphs, knowledge maps, and dead exports. Zero runtime dependencies, 66/66 tests green.',
    language: 'Python',
    url: 'https://github.com/ezrahbett07/repo-mri',
    stack: ['Python', 'AST', 'Git'],
    featured: true,
  },
  {
    name: 'ai-code-review',
    description:
      'GitHub Action for AI-powered PR review — configurable tones, inline comments, and focus areas. Runs automatically on every pull request.',
    language: 'TypeScript',
    url: 'https://github.com/ezrahbett07/ai-code-review',
    stack: ['TypeScript', 'GitHub Actions', 'LLM'],
    featured: true,
  },
  {
    name: 'blockwright',
    description:
      'A Tetris-like puzzle game with a real Canvas 2D renderer, requestAnimationFrame loop, and 45/45 passing tests.',
    language: 'TypeScript',
    url: 'https://github.com/ezrahbett07/blockwright',
    stack: ['TypeScript', 'React', 'Canvas', 'Vite'],
    featured: true,
  },
  {
    name: 'pagewright',
    description:
      'Lean visual website builder and CMS: compose pages from drag-and-drop blocks and publish instantly. Next.js 16 + Prisma + Postgres.',
    language: 'TypeScript',
    url: 'https://github.com/ezrahbett07/pagewright',
    stack: ['Next.js', 'React', 'Prisma', 'Tailwind'],
  },
  {
    name: 'sukit-v1',
    description:
      'Modular SaaS platform with auth, a Prisma schema, and an export engine — the predecessor to pagewright.',
    language: 'TypeScript',
    url: 'https://github.com/ezrahbett07/sukit-v1',
    stack: ['Next.js', 'Prisma', 'NextAuth'],
  },
  {
    name: 'quantbot',
    description:
      'Trading research monorepo — engine, docs, and research workspaces in a single pnpm workspace.',
    language: 'TypeScript',
    url: 'https://github.com/ezrahbett07/quantbot',
    stack: ['TypeScript', 'pnpm', 'Monorepo'],
  },
  {
    name: 'PAR5',
    description:
      '5-bar parallel robot: forward/inverse kinematics, an STM32 firmware target, and a suite of self-tests.',
    language: 'Python',
    url: 'https://github.com/ezrahbett07/PAR5',
    stack: ['Python', 'STM32', 'Robotics'],
  },
  {
    name: 'ocdash',
    description:
      'Local dashboard with a SQLite store for tracking and visualizing data on your own machine.',
    language: 'Python',
    url: 'https://github.com/ezrahbett07/ocdash',
    stack: ['Python', 'SQLite'],
  },
  {
    name: 'scoopwell',
    description:
      'A responsive ice-cream shop website — hero, flavors, locations, and story sections built in Next.js.',
    language: 'TypeScript',
    url: 'https://github.com/ezrahbett07/scoopwell',
    stack: ['Next.js', 'React', 'Tailwind'],
  },
  {
    name: 'Laptop-Diagnostic-Tool',
    description:
      'Hardware diagnostics for Windows laptops — checks battery health, disk, temperature, and more.',
    language: 'PowerShell',
    url: 'https://github.com/ezrahbett07/Laptop-Diagnostic-Tool',
    stack: ['PowerShell', 'Windows'],
  },
]

export const skills = {
  Primary: ['TypeScript', 'JavaScript', 'Python', 'Git', 'GitHub Actions'],
  Secondary: ['React', 'Next.js', 'Canvas / WebGL', 'LLM APIs', 'REST APIs'],
  Tools: ['Vite', 'Vitest', 'ESLint', 'Prettier', 'Tailwind CSS', 'Prisma'],
}

export const focusAreas = [
  {
    title: 'AI-assisted development',
    body: 'LLM integrations, code generation, and review bots that ship real work.',
  },
  {
    title: 'Developer experience',
    body: 'CLI tools, GitHub Actions, and productivity tooling for teams and solo devs.',
  },
  {
    title: 'Frontend engineering',
    body: 'Canvas rendering, real-time apps, and interactive game development.',
  },
  {
    title: 'Static analysis',
    body: 'Python AST parsing, code metrics, and repository intelligence.',
  },
]

export const languageColor: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  PowerShell: '#012456',
}