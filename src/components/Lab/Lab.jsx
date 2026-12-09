import { FaGithub } from 'react-icons/fa'
import { labProjects } from '../../data/projects'

export function Lab() {
  return (
    <section className="lab shell" id="maker-lab" aria-labelledby="lab-title" tabIndex={-1}>
      <h2 id="lab-title">Laboratório</h2>
      <ol className="lab-list" role="list">
        {labProjects.map(project => (
          <li key={project.id}>
            <article className="lab-project" id={project.id}>
              <div className="lab-caption">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.link && <a className="button button-secondary" href={project.link} target="_blank"
                  rel="noreferrer" aria-label={`Ver código de ${project.title}`}><FaGithub aria-hidden="true" /> Ver código</a>}
              </div>
              {project.img && <img src={project.img} alt={project.alt} loading="lazy" />}
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
