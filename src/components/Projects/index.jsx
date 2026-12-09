import { FaGithub } from 'react-icons/fa'
import { FiPlay } from 'react-icons/fi'
import BrazilFeature from './BrazilFeature'
import gameImage from '../../assets/brazilAdventure.webp'
import { digitalProjects, labProjects } from '../../data/projects'

const otherProjects = [...digitalProjects, ...labProjects]

export function Projects() {
  return (
    <section className="projects shell" id="projetos" aria-labelledby="projects-title" tabIndex={-1}>
      <h2 id="projects-title">Projetos</h2>
      <BrazilFeature gameImage={gameImage} />
      <h3 className="other-projects-title">Outros projetos</h3>
      <ul className="project-list" role="list">
        {otherProjects.map(project => (
          <li key={project.id}>
            <article className="project-row" id={project.id}>
              {project.img && <img className="project-image" src={project.img} alt={project.alt} loading="lazy" />}
              <div className="project-caption">
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <ul className="project-stack" aria-label="Tecnologias" role="list">
                  {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
              <div className="project-links">
                {project.demoLink && <a className="button button-secondary" href={project.demoLink} target="_blank" rel="noreferrer"
                  aria-label={`Testar ${project.title}`}><FiPlay aria-hidden="true" /> Demo</a>}
                <a className="button button-secondary" href={project.link} target="_blank" rel="noreferrer"
                  aria-label={`Ver código de ${project.title}`}><FaGithub aria-hidden="true" /> Código</a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
