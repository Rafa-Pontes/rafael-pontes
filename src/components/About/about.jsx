import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { experiences } from '../../data/experience'

export function About() {
  return (
    <p>
      Sou Rafael Pontes, tenho 20 anos e sou de São Paulo. Estudo Análise e Desenvolvimento de Sistemas na Unicsul e venho construindo minha trajetória como desenvolvedor web. Gosto de aprender na prática, seja criando interfaces com React ou experimentando ideias na bancada com Arduino.
    </p>
  )
}

export function Experience() {
  const [selectedDate, setSelectedDate] = useState(experiences[0].date)
  const selectedIndex = experiences.findIndex(item => item.date === selectedDate)
  const selected = experiences[selectedIndex]

  return (
    <section className="trajectory shell" id="trajetoria" aria-labelledby="trajectory-title" tabIndex={-1}>
      <h2 id="trajectory-title">Trajetória</h2>
      <div className="trajectory-timeline">
        <div className="trajectory-controls">
          <button className="icon-button" type="button" aria-label="Marco anterior"
            disabled={selectedIndex === 0} onClick={() => setSelectedDate(experiences[selectedIndex - 1].date)}>
            <FiChevronLeft aria-hidden="true" />
          </button>
          <p>Selecione uma data</p>
          <button className="icon-button" type="button" aria-label="Próximo marco"
            disabled={selectedIndex === experiences.length - 1} onClick={() => setSelectedDate(experiences[selectedIndex + 1].date)}>
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
        <div
          className="trajectory-dates"
          role="radiogroup"
          aria-label="Marcos da trajetória"
        >
          <div className="trajectory-wheel" style={{ '--selected-index': selectedIndex }}>
            {experiences.map((item, index) => (
              <label className="trajectory-date" key={item.date} data-planned={item.planned} style={{ '--date-index': index }}>
                <input
                  type="radio"
                  name="trajectory-date"
                  aria-label={`${item.month} ${item.date.slice(0, 4)}${item.planned ? ', previsão' : ''}`}
                  checked={selectedDate === item.date}
                  onChange={() => setSelectedDate(item.date)}
                  aria-controls="trajectory-detail"
                />
                <time dateTime={item.date}>
                  <span>{item.month}</span>
                  <strong>{item.date.slice(0, 4)}</strong>
                </time>
              </label>
            ))}
          </div>
        </div>
        <div className="trajectory-detail" id="trajectory-detail" aria-live="polite" aria-atomic="true">
          <div key={selectedDate}>
            <h3>{selected.title}</h3>
            {selected.organization && <p className="trajectory-organization">{selected.organization}</p>}
            <p>{selected.description}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
