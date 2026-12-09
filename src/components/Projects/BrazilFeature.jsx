import { FaGithub } from 'react-icons/fa'
import './BrazilFeature.css'

const technologies = ['React', 'TypeScript', 'CSS', 'Vite']

export default function BrazilFeature({ gameImage }) {
  return (
    <article id="brazil-adventure" className="brazil-feature" aria-labelledby="brazil-title" tabIndex={-1}>
      <img src={gameImage} alt="Cenário ilustrado com praia, montanhas, rio e animais brasileiros"
        width="1672" height="941" loading="lazy" />
      <div>
        <h3 id="brazil-title">Brazil Adventure</h3>
        <p>Jogo educacional voltado principalmente a estudantes do 1º ao 5º ano do Ensino Fundamental. O jogador aprende geografia ao avançar por desafios sobre biomas, fauna, flora, cultura, culinária e estados brasileiros.</p>
        <p>Desenvolvi o front-end em equipe, com Scrum. Apresentei o jogo a professores de uma escola na minha primeira palestra.</p>
        <ul className="project-tools" aria-label="Tecnologias" role="list">
          {technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="brazil-actions">
          <a className="button" href="https://prototipo-gray-two.vercel.app/" target="_blank" rel="noreferrer">Jogar</a>
          <a className="icon-button" href="https://github.com/ByteClub378/Prototipo" target="_blank" rel="noreferrer"
            aria-label="Ver código de Brazil Adventure"><FaGithub aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  )
}
