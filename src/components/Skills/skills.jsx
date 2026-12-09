import { createElement } from 'react'
import { skillGroups } from '../../data/skills'

const toolsByName = new Map(skillGroups.flatMap(group => group.tools).map(tool => [tool.name, tool]))
const rows = [
  { label: 'Principais tecnologias', names: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'React Native', 'HTML', 'CSS'] },
  { label: 'Banco de dados, ferramentas e hardware', names: ['MySQL', 'Git', 'GitHub', 'Figma', 'Arduino', 'C++'] },
].map(({ label, names }) => ({
  label,
  tools: names.map(name => toolsByName.get(name)),
}))

function TechnologyList({ label, tools }) {
  return (
    <ul className="technology-list" role="list" aria-label={label} aria-hidden={label ? undefined : true}>
      {tools.map(({ name, icon, color }) => (
        <li key={name}>
          {createElement(icon, { 'aria-hidden': true, color })}
          {name}
        </li>
      ))}
    </ul>
  )
}

export function Skills() {
  return (
    <section className="skills shell" id="habilidades" aria-labelledby="skills-title" tabIndex={-1}>
      <h2 id="skills-title">Tecnologias</h2>
      <div className="technology-carousel">
        {rows.map(({ label, tools }) => (
          <div className="technology-viewport" key={label}>
            <div className="technology-track">
              <TechnologyList label={label} tools={tools} />
              <TechnologyList tools={tools} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
