import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Focus from '../components/Focus'
import Spotlight from '../components/Spotlight'

export default function Home() {
  return (
    <>
      <Spotlight />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Focus />
    </>
  )
}