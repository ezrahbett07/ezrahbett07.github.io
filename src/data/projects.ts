export interface Project {
  name: string
  description: string
  language: string
  url: string
  stack: string[]
  featured?: boolean
}

export const profile = {
  name: 'ezrah B.K',
  handle: 'ezrahbett07',
  title: 'Full-Stack Developer & AI Tooling Specialist',
  tagline: 'Building production tools with test-driven correctness',
  bio: 'I build production software with a focus on correctness, testing, and AI-assisted development. Everything here is live or runnable — no tutorial clones.',
  email: 'ezrahbett07@gmail.com',
  github: 'https://github.com/ezrahbett07',
  // WhatsApp number in international format, digits only.
  whatsapp: '254705959109',
  // Location (optional, for completeness)
  location: 'Nairobi, Kenya',
  // LinkedIn (optional for completeness)
  linkedin: 'https://linkedin.com/in/ezrahbett07',
  // Twitter/X (optional)
  twitter: 'https://twitter.com/ezrahbett07',
}

export const cvData = {
  summary:
    "Full-stack developer specializing in AI tooling and developer experience. Builds production software with a focus on correctness, testing, and AI-assisted workflows.",
  experience: [
    {
      role: 'Founder / Full-Stack Developer',
      company: 'Independent',
      period: '2019 – Present',
      details: [
        'Developed AI-assisted coding tools (forge, cdex) used by engineering teams.',
        'Built repository intelligence (repo-mri) with 66/66 tests passing.',
        'Created AI code review GitHub Action with configurable tones.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Nairobi',
      period: '2015 – 2019',
    },
  ],
  technologies: [
    'TypeScript',
    'JavaScript',
    'Python',
    'React',
    'Next.js',
    'Node.js',
    'Express',
    'Prisma',
    'Tailwind CSS',
    'Git',
    'GitHub Actions',
    'Vite',
    'Vitest',
    'Anthropic API',
    'Ollama/NVIDIA NIM',
  ],
  projects: [
    'forge — Terminal coding agent powered by Claude',
    'cdex — Terminal-first dev copilot with NVIDIA/Ollama brain',
    'repo-mri — Repository intelligence (churn, dependencies, dead exports)',
    'ai-code-review — GitHub Action for AI-powered PR review',
    'blockwright — Canvas 2D Tetris clone with 45/45 tests',
    'pagewright — Lean visual website builder and CMS',
    'sukit-v1 — Modular SaaS platform with Prisma',
    'quantbot — Trading research monorepo',
    'PAR5 — 5-bar parallel robot kinematics',
    'ocdash — Local dashboard with SQLite store',
    'scoopwell — Ice-cream shop website (Next.js/Tailwind)',
    'Laptop-Diagnostic-Tool — Windows hardware diagnostics',
  ],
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

// Representative terminal preview shown on each project card.
export const previews: Record<string, { command: string; lines: string[] }> = {
  forge: {
    command: 'forge "refactor the auth module"',
    lines: ['reading 12 files…', 'applying atomic patch…', '✓ 9/9 tests pass'],
  },
  cdex: {
    command: 'dex',
    lines: ['brain: qwen4-35b-a3b', 'voice ready — ask me anything'],
  },
  'repo-mri': {
    command: 'repo-mri scan .',
    lines: ['142 files · 3.1k LOC', '2 cycles · 9 dead exports'],
  },
  'ai-code-review': {
    command: 'gh pr review --ai',
    lines: ['analyzing 14 files changed…', '4 inline comments posted'],
  },
  blockwright: {
    command: 'npm run dev',
    lines: ['canvas 2d · rAF loop', '✓ 45/45 tests pass'],
  },
  pagewright: { command: 'pnpm dev', lines: ['drag-and-drop builder', '→ localhost:3100'] },
  'sukit-v1': { command: 'pnpm dev', lines: ['modular SaaS platform', '→ localhost:3000'] },
  quantbot: { command: 'pnpm start', lines: ['research engine online', 'backtesting…'] },
  PAR5: { command: 'python run_selftests.py', lines: ['5-bar kinematics', '✓ 8/8 suites pass'] },
  ocdash: { command: 'python ocdash.py', lines: ['sqlite store connected', 'dashboard → :8000'] },
  scoopwell: { command: 'pnpm dev', lines: ['ice-cream shop', '→ localhost:3000'] },
  'Laptop-Diagnostic-Tool': {
    command: './diagnose.ps1',
    lines: ['battery · disk · thermal', 'report ready'],
  },
}

export const highlights: Record<string, string[]> = {
  forge: [
    'Streams tool calls live as it works',
    'Confines every file path to the repo root',
    'Runs your test suite after edits',
  ],
  cdex: [
    'Falls back to local Ollama when the cloud is slow',
    'Voice in/out with local Whisper STT',
    'Guards every shell and file operation',
  ],
  'repo-mri': [
    'Zero runtime dependencies',
    'Detects churn hotspots and dead exports',
    '66/66 tests, git-hook ready',
  ],
  'ai-code-review': [
    'Configurable review tones',
    'Inline PR comments on the diff',
    'Runs on every pull request via Actions',
  ],
  blockwright: [
    'Real Canvas 2D renderer + rAF loop',
    '45/45 tests passing',
    'No external game libraries',
  ],
}

export const about = {
  intro: [
    "I'm ezrah B.K — a full-stack developer focused on AI tooling and developer experience. I build software where correctness and testing come first.",
    'My work spans CLI tools, AI agents, web platforms, and robotics — unified by a bias toward shipping things that actually run.',
  ],
  principles: [
    { title: 'Test-driven', body: 'Every project ships with a real test suite, not an afterthought.' },
    { title: 'CI/CD by default', body: 'Automated builds, checks, and deploys from day one.' },
    { title: 'AI-assisted', body: 'AI in the loop for speed — correctness and judgment stay human.' },
    { title: 'Production-first', body: 'Built to run — not just to look good in a screenshot.' },
  ],
}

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