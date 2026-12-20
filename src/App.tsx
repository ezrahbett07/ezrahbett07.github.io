import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Focus from './components/Focus'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Spotlight from './components/Spotlight'

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-sans text-paper antialiased">
      <Spotlight />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Focus />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}