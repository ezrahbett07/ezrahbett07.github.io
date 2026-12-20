import { profile, cvData } from '../data/projects'

export default function CV() {
  const generatePDF = () => {
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const html = `
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <style>
            @page { size: A4; margin: 2cm; }
            body {
              font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
              color: #0a0a0b;
              background: #fff;
              margin: 0;
              line-height: 1.6;
            }
            h1 {
              font-family: 'Fraunces', Georgia, serif;
              font-size: 2.5rem;
              font-weight: 400;
              margin: 0 0 0.5rem 0;
              letter-spacing: -0.02em;
            }
            h2 {
              font-size: 1.25rem;
              font-weight: 500;
              margin: 1.5rem 0 0.75rem 0;
              letter-spacing: 0.05em;
            }
            h3 {
              font-size: 1rem;
              font-weight: 600;
              margin: 0.75rem 0 0.25rem 0;
            }
            .period {
              color: #555;
              font-size: 0.85rem;
            }
            .company {
              font-weight: 500;
            }
            ul {
              margin: 0;
              padding-left: 1.25rem;
            }
            li {
              margin-bottom: 0.25rem;
            }
            .section {
              margin-bottom: 1.5rem;
            }
            .tech-list {
              display: flex;
              flex-wrap: wrap;
              gap: 0.5rem 1rem;
              font-size: 0.9rem;
            }
            .tech {
              background: #e9e7e2;
              padding: 0.25rem 0.5rem;
              border-radius: 3px;
            }
            .summary {
              font-size: 1.1rem;
              color: #333;
            }
          </style>
        </head>
        <body>
          <h1>${profile.name}</h1>
          <p class="period">${profile.title} • ${profile.location || ''}</p>
          <p class="summary">${cvData.summary}</p>

          <div class="section">
            <h2>Experience</h2>
            ${cvData.experience
              .map(
                (exp) => `
              <h3 class="company">${exp.company}</h3>
              <p><span class="period">${exp.period}</span></p>
              <ul>
                ${exp.details.map((d) => `<li>${d}</li>`).join('')}
              </ul>
            `,
              )
              .join('')}
          </div>

          <div class="section">
            <h2>Education</h2>
            ${cvData.education
              .map(
                (edu) => `
              <h3>${edu.degree}</h3>
              <p class="period">${edu.institution}, ${edu.period}</p>
            `,
              )
              .join('')}
          </div>

          <div class="section">
            <h2>Technologies</h2>
            <div class="tech-list">
              ${cvData.technologies.map((t) => `<span class="tech">${t}</span>`).join('')}
            </div>
          </div>

          <div class="section">
            <h2>Projects</h2>
            <ul>
              ${cvData.projects.map((p) => `<li>${p}</li>`).join('')}
            </ul>
          </div>
        </body>
      </html>
    `

    printWindow.document.write(html)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => {
      printWindow.print()
      printWindow.close()
    }, 500)
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-12" id="cv">
      <h2 className="font-display text-3xl font-medium text-paper lg:text-4xl">Curriculum Vitae</h2>

      <div className="mt-8">
        <h3 className="font-mono text-sm text-accent uppercase tracking-wider">SUMMARY</h3>
        <p className="mt-2 text-base text-muted">{cvData.summary}</p>

        <div className="mt-10">
          <h3 className="font-mono text-sm text-accent uppercase tracking-wider">EXPERIENCE</h3>
          {cvData.experience.map((exp) => (
            <div key={exp.company} className="mt-4">
              <h4 className="text-sm font-medium text-paper">{exp.company}</h4>
              <p className="text-xs text-faint">{exp.role} • {exp.period}</p>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {exp.details.map((d, i) => (
                  <li key={i}>• {d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-mono text-sm text-accent uppercase tracking-wider">EDUCATION</h3>
          <div className="mt-4">
            {cvData.education.map((edu) => (
              <div key={edu.institution} className="mb-2">
                <h4 className="text-sm font-medium text-paper">{edu.degree}</h4>
                <p className="text-xs text-faint">
                  {edu.institution}, {edu.period}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-mono text-sm text-accent uppercase tracking-wider">TECHNOLOGIES</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {cvData.technologies.map((t) => (
              <span
                key={t}
                className="border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-faint"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-mono text-sm text-accent uppercase tracking-wider">PROJECTS</h3>
          <ul className="mt-4 space-y-1 text-sm text-muted">
            {cvData.projects.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-line pt-6">
        <button
          onClick={generatePDF}
          className="border border-accent px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-ink"
        >
          Download PDF</button>
      </div>
    </section>
  )
}