import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import { Footer } from './components/Footer/Footer'
import { resume } from './data/profile'
import portrait from './assets/rafael-perfil.webp'
import lab from './assets/labamba.webp'
import game from './assets/brazilAdventure.webp'
import Album from './Album'

gsap.registerPlugin(ScrollTrigger)
import { skillGroups } from './data/skills'
import train from './assets/metro.svg'

const tools = skillGroups.flatMap(group => group.tools)
const rows = [
  ['React', 'TypeScript', 'JavaScript', 'Node.js', 'ChatGPT', 'Claude'],
  ['Arduino', 'Blender 3D', 'Figma', 'Git', 'MySQL', 'C++', 'Excel'],
].map(row => row.map(name => tools.find(tool => tool.name === name)))

const stations = [
  ['Colégio Walter Belian', 'Participei de projetos de iniciação científica e explorei a eletrônica na prática.'],
  ['Universidade Cruzeiro do Sul (UNICSUL)', 'Comecei o curso de Análise e Desenvolvimento de Sistemas, com foco em desenvolvimento web e arquitetura de software.'],
  ['Fundação Zerrenner', 'Comecei a trabalhar como Jovem Aprendiz, apoiando a rotina escolar e prestando suporte de TI.'],
  ['ByteClub e Brazil Adventure', 'Desenvolvi em equipe o front-end de um jogo sobre o Brasil. Na minha primeira palestra, apresentei o jogo a professores.'],
  ['Desenvolvedor de Software', 'Quero trabalhar com desenvolvimento front-end e mobile, criando interfaces para a web e aplicativos.'],
]

function motion() {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ autoRaf: true, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.to('.photo', { scale: 1.55, yPercent: 26, scrollTrigger: {
      trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true,
    } })
    gsap.utils.toArray('figure').forEach(el => gsap.from(el, {
      y: 60, opacity: 0, scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 72%', scrub: true },
    }))
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.route', start: 'top 55%', end: 'bottom 55%', scrub: true },
    })
      .from('.rail', { scaleY: 0 }, 0)
      .to('.train', { top: '100%' }, 0)
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(document.querySelector('.metro'))
    observer.observe(document.querySelector('main'))
    return () => {
      observer.disconnect()
      lenis.destroy()
    }
  })
  return () => media.revert()
}

export default function App() {
  useEffect(motion, [])
  return <>
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <header id="inicio">
      <nav>
        <a className="logo" href="#inicio">RP<span>.</span></a>
        <div><a href="#manifesto">Manifesto</a><a href="#projetos">Projetos</a><a href="#trajetoria">Trajetória</a></div>
        <a href="#contato">Contato <FiArrowUpRight/></a>
      </nav>
      <div className="cover">
        <div className="copy" id="conteudo">
          <small><FiMapPin/> 011 — Itaquera, São Paulo</small>
          <h1>Rafael<br/>Pontes<span>.</span></h1>
          <p>Desenvolvedor Front-end & Maker</p>
          <div className="actions">
            <a className="primary" href="#projetos">Explorar projetos <FiArrowUpRight/></a>
            <a href={resume} download="Rafael-Pontes-Curriculo.pdf">Currículo <FiArrowDown/></a>
          </div>
        </div>
        <div className="photo">
          <img src={portrait} alt="Rafael Pontes"/>
          <svg className="star" viewBox="-50 -50 100 100" aria-hidden="true">
            {[0,45,90,135].map(a => <path key={a} transform={'rotate('+a+')'} d="M0 -49V49" stroke="currentColor" strokeWidth="14"/>)}
          </svg>
        </div>
      </div>
      <a className="scroll" href="#manifesto"><FiArrowDown/> Role para explorar</a>
    </header>
    <main>
      <section id="manifesto">
        <small>02 / 06 &nbsp; — &nbsp; Manifesto</small>
        <h2>Tudo começou com a curiosidade de entender <span>como as coisas funcionam.</span></h2>
        <p>Hoje, construo minhas próprias respostas através de código, eletrônica e criatividade.</p>
        <div className="photos">
          {[[lab,'Arduino · Labamba'],['/guitar.svg','Impressão 3D · Guitarduino'],['/sp.jpg','Fotografia · São Paulo'],[game,'Desenvolvimento · Brazil Adventure']].map(([src,title]) =>
            <figure key={title}><img loading="lazy" src={src} alt=""/><figcaption>{title}</figcaption></figure>)}
        </div>
      </section>
      <Album/>
      <section id="tecnologias" aria-label="Tecnologias">
        <small>04 / 06 &nbsp; — &nbsp; Tecnologias</small>
        {rows.map(row =>
          <div className="ticker" key={row[0].name}>{[0,1,2,3].map(n =>
            <div key={n} aria-hidden={!!n}>
              {row.map(tool =>
                <tool.icon key={tool.name} color={tool.color} role="img" aria-label={tool.name}/>)}
            </div>)}</div>)}
      </section>
      <section id="trajetoria">
        <small>05 / 06 &nbsp; — &nbsp; Partida em Itaquera</small>
        <h2>Trajetória<span>.</span></h2>
        <div className="metro">
          <div className="route" aria-hidden="true">
            <div className="rail"/>
            <img className="train" src={train} alt=""/>
          </div>
          <ol>
            {stations.map(([name, detail], i) => <li key={name}>
              <small>{i===stations.length-1?'Próxima estação':'Estação 0'+(i+1)}</small>
              <h3>{name}</h3>
              <p>{detail}</p>
            </li>)}
          </ol>
        </div>
      </section>
    </main>
    <Footer/>
  </>
}
