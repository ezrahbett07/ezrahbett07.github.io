import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Focus from './components/Focus'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-sans text-paper antialiased">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Focus />
      </main>
      <Footer />
    </div>
  )
}