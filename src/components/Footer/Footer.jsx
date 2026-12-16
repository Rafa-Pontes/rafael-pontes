import { createElement, useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'
import { githubProfile, linkedinProfile, resume } from '../../data/profile'

const email = 'pontesr1234@outlook.com'
const contacts = [
  { name: 'LinkedIn', href: linkedinProfile, icon: FaLinkedin, color: '#0A66C2' },
  { name: 'GitHub', href: githubProfile, icon: FaGithub, color: '#F8F4F5' },
]

export function Footer() {
  const [notice, setNotice] = useState(null)
  const timeoutRef = useRef(null)
  const noticeIdRef = useRef(0)

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  async function copyEmail() {
    let message

    try {
      await navigator.clipboard.writeText(email)
      message = 'E-mail copiado!'
    } catch {
      message = `Não foi possível copiar. E-mail: ${email}`
    }

    clearTimeout(timeoutRef.current)
    setNotice({ message, id: ++noticeIdRef.current })
    timeoutRef.current = setTimeout(() => setNotice(null), 3000)
  }

  return (
    <footer className="contact shell" id="contato" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-main">
        <h2 id="contact-title">Vamos<br/>construir<br/><span>algo?</span></h2>
        <ul className="contact-links" role="list">
          {contacts.map(({ name, href, icon, color }) => (
            <li key={name}>
              <a className="icon-button" href={href} aria-label={name} target="_blank" rel="noreferrer">
                {createElement(icon, { 'aria-hidden': true, color })}
              </a>
            </li>
          ))}
          <li>
            <button className="icon-button" type="button" aria-label="Copiar endereço de e-mail" onClick={copyEmail}>
              <FiMail aria-hidden="true" />
            </button>
          </li>
        </ul>
      </div>
      <div className="contact-bottom">
        <small>Rafael Pontes · Itaquera, SP</small>
        <div className="project-links">
          <a href="/creditos.html">Créditos</a>
          <a href={resume} download="Rafael-Pontes-Curriculo.pdf">Currículo (PDF)</a>
          <a href="#inicio">Voltar ao início</a>
        </div>
      </div>
      <div className="contact-status" role="status">
        {notice && <p className="contact-toast" key={notice.id}>{notice.message}</p>}
      </div>
    </footer>
  )
}
