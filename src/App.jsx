import { Header } from './components/Header/header'
import { Hero } from './components/Hero/hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills/skills'
import { Experience } from './components/About/about'
import { Footer } from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
      </main>
      <Footer />
    </>
  )
}
