import { useRef, useState } from 'react'
import { FiArrowUpRight, FiX } from 'react-icons/fi'
import { digitalProjects, labProjects } from './data/projects'
import game from './assets/brazilAdventure.webp'

const tracks = [
  {
    title: 'Brazil Adventure', img: game, alt: 'Cenário do jogo Brazil Adventure',
    description: 'A cada desafio, o jogador explora os biomas, a fauna e a cultura dos estados brasileiros. Desenvolvi o front-end com a ByteClub e apresentei o jogo a professores para uso nos anos iniciais do Ensino Fundamental.',
    technologies: ['React', 'TypeScript', 'CSS', 'Vite'],
    link: 'https://github.com/ByteClub378/Prototipo',
    demoLink: 'https://prototipo-gray-two.vercel.app/',
  },
  { ...digitalProjects[0], title: 'EduConnect' },
  digitalProjects[1],
  {
    title: 'Guitarduino', img: '/guitar.svg', alt: 'Ilustração de uma guitarra eletrônica',
    technologies: ['Arduino', 'Impressão 3D'],
    description: 'Uma guitarra feita na bancada. O braço branco, impresso em 3D, abriga os botões que acionam as notas com Arduino.',
  },
  labProjects[0], digitalProjects[2],
]
const categories = ['Game Development', 'Mobile', 'Web Game', 'Hardware', 'Robótica', 'Física e programação']

export default function Album() {
  const [active, setActive] = useState(null)
  const [selected, select] = useState(0)
  const [playing, play] = useState(false)
  const modal = useRef(null)
  const preview = useRef(null)
  const project = tracks[selected]
  function follow(event) {
    preview.current.style.left = Math.min(event.clientX + 24, window.innerWidth - 330) + 'px'
    preview.current.style.top = Math.max(10, Math.min(event.clientY - 90, window.innerHeight - 210)) + 'px'
  }
  return <section id="projetos">
    <small>03 / 06 &nbsp; — &nbsp; Tracklist</small>
    <h2>Projetos<span>.</span></h2>
    <div onPointerLeave={() => setActive(null)} onPointerMove={follow}>
      {tracks.map((track, index) => <button className="track" key={track.title}
        onPointerEnter={event => event.pointerType === 'mouse' && setActive(track)}
        onClick={() => { select(index); setActive(null); modal.current.showModal() }}>
        <small>0{index+1}</small><strong>{track.title}</strong>
        <em>{categories[index]}</em><FiArrowUpRight />
      </button>)}
    </div>
    {active && <img className="backdrop" alt="" src={active.img}/>}
    <div ref={preview} className="preview">{active && <img key={active.title} alt="" src={active.img}/>}</div>
    <dialog ref={modal} aria-labelledby="project-title" data-lenis-prevent onClose={() => play(false)}>
      <button className="close" aria-label="Fechar" onClick={() => modal.current.close()}><FiX/></button>
      <article>
        {playing ? <iframe src={project.demoLink} title="Brazil Adventure" allowFullScreen/> :
          <img src={project.img} alt={project.alt}/>}
        <div>
          <small>Faixa 0{selected+1} / {categories[selected]}</small>
          <h2 id="project-title">{project.title}</h2>
          <p>{project.description}</p>
          <small>{project.technologies.join(' · ')}</small>
          <div className="actions">
            {project.demoLink && <a className="primary" target="_blank" rel="noreferrer" href={project.demoLink}>{selected === 5 ? 'Simular' : 'Jogar'} <FiArrowUpRight/></a>}
            {project.link && <a href={project.link} target="_blank" rel="noreferrer">GitHub ↗</a>}
            {selected === 0 && <button onClick={() => play(!playing)}>{playing ? 'Ver capa' : 'Jogar aqui'}</button>}
            <button onClick={() => {play(false); select((selected+1)%tracks.length); modal.current.scrollTop = 0}}>Próxima →</button>
          </div>
        </div>
      </article>
    </dialog>
  </section>
}
