import portrait from '../../assets/rafael-perfil.webp'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiDownload } from 'react-icons/fi'
import { githubProfile, linkedinProfile, resume } from '../../data/profile'

export function Hero() {
  return (
    <section className="hero shell" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div>
        <p className="eyebrow">Rafael Pontes</p>
        <h1 id="hero-title">Desenvolvedor <span>Front-end</span></h1>
        <p className="hero-description">Crio interfaces para web com React e aplicativos com React Native.</p>
        <p className="hero-education">Estudante de Análise e Desenvolvimento de Sistemas na Universidade Cruzeiro do Sul</p>
        <div className="actions">
          <a className="button" href="#projetos">Ver projetos</a>
          <a className="button button-secondary" href={resume} download="Rafael-Pontes-Curriculo.pdf">
            <FiDownload aria-hidden="true" /> Baixar currículo
          </a>
        </div>
        <div className="hero-social">
          <a href={githubProfile} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
          <a href={linkedinProfile} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
        </div>
      </div>
      <figure className="hero-portrait">
        <img src={portrait} alt="Rafael Pontes" fetchPriority="high" />
        <figcaption>São Paulo, SP</figcaption>
      </figure>
    </section>
  )
}
