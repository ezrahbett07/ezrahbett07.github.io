import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Focus from './components/Focus'
import Contact from './components/Contact'
import CV from './components/CV'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Spotlight from './components/Spotlight'

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-sans text-paper antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:border focus:border-accent focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-accent"
      >
        Skip to content
      </a>
      <Spotlight />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Focus />
        <CV />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}