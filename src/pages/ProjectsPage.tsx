import Projects from '../components/Projects'

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12" id="projects">
      <h2 className="font-display text-3xl font-medium text-paper lg:text-4xl">Projects</h2>
      <Projects showAll={true} />
    </section>
  )
}