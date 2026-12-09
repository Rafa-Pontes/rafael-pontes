import { useRef, useState } from 'react'
import { FiMoreVertical } from 'react-icons/fi'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !menuOpen) return
    setMenuOpen(false)
    menuButtonRef.current.focus()
  }

  return (
    <header className="shell site-header" onKeyDown={closeOnEscape}>
      <a className="site-mark" href="#inicio" aria-label="Rafael Pontes, início" onClick={() => setMenuOpen(false)}>
        RP<span>.</span>
      </a>
      <button className="icon-button site-menu-toggle" type="button" ref={menuButtonRef}
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="site-nav"
        onClick={() => setMenuOpen(open => !open)}>
        <FiMoreVertical aria-hidden="true" />
      </button>
      <nav className="site-nav" id="site-nav" data-open={menuOpen} aria-label="Navegação principal">
        <a href="#habilidades" onClick={() => setMenuOpen(false)}>Tecnologias</a>
        <a href="#projetos" onClick={() => setMenuOpen(false)}>Projetos</a>
        <a href="#trajetoria" onClick={() => setMenuOpen(false)}>Trajetória</a>
        <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
      </nav>
    </header>
  )
}
