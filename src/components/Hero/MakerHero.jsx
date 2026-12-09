import { useEffect, useRef, useState } from 'react'
import './MakerHero.css'

const notes = [
  { label: 'Dó', frequency: 261.63 },
  { label: 'Ré', frequency: 293.66 },
  { label: 'Mi', frequency: 329.63 },
  { label: 'Sol', frequency: 392 },
  { label: 'Lá', frequency: 440 },
]

export default function MakerHero({ guitarImage }) {
  const audioRef = useRef(null)
  const lightTimer = useRef(null)
  const [activeNote, setActiveNote] = useState(null)
  const [audioError, setAudioError] = useState('')

  useEffect(() => () => {
    clearTimeout(lightTimer.current)
    const audio = audioRef.current
    audioRef.current = null
    if (audio && audio.state !== 'closed') {
      audio.close().catch(() => {})
    }
  }, [])

  async function playNote({ label, frequency }) {
    const AudioEngine = window.AudioContext || window.webkitAudioContext
    if (!AudioEngine) {
      setAudioError('Este navegador não oferece suporte ao áudio da guitarra.')
      return
    }

    try {
      const audio = (audioRef.current ??= new AudioEngine())
      if (audio.state !== 'running') await audio.resume()
      if (audio !== audioRef.current) return
      if (audio.state !== 'running') {
        setAudioError('O som não iniciou. Toque em uma nota para tentar de novo.')
        return
      }

      const oscillator = audio.createOscillator()
      const volume = audio.createGain()
      const now = audio.currentTime
      oscillator.type = 'triangle'
      oscillator.frequency.value = frequency
      volume.gain.setValueAtTime(0.001, now)
      volume.gain.exponentialRampToValueAtTime(0.16, now + 0.012)
      volume.gain.exponentialRampToValueAtTime(0.001, now + 0.45)
      oscillator.connect(volume)
      volume.connect(audio.destination)
      oscillator.onended = () => {
        oscillator.disconnect()
        volume.disconnect()
      }
      oscillator.start(now)
      oscillator.stop(now + 0.46)

      setAudioError('')
      setActiveNote(label)
      clearTimeout(lightTimer.current)
      lightTimer.current = setTimeout(() => setActiveNote(null), 450)
    } catch {
      setAudioError('O som não iniciou. Toque em uma nota para tentar de novo.')
    }
  }

  return (
    <section id="inicio" className="maker-hero" aria-labelledby="maker-title">
      <div className="maker-intro">
        <p className="maker-role">Desenvolvedor front-end e mobile</p>
        <h1 id="maker-title">Rafael<br />Pontes<span>.</span></h1>
        <p className="maker-description">
          Crio interfaces em React. Na minha bancada, Arduino e impressão 3D
          viraram uma guitarra.
        </p>
        <a className="maker-action" href="#brazil-adventure">
          Ver projeto em destaque <span aria-hidden="true">↓</span>
        </a>
      </div>

      <figure className="maker-instrument">
        {guitarImage && (
          <img className="maker-guitar" src={guitarImage}
            alt="Guitarduino de Rafael, com braço branco impresso em 3D"
            fetchPriority="high" />
        )}
        <div className="maker-instrument-heading">
          <strong>Guitarduino</strong>
          <span className="maker-hint">
            <span className="maker-led" data-active={Boolean(activeNote)} aria-hidden="true" />
            Toque uma nota
          </span>
        </div>
        <div className="maker-notes" role="group" aria-label="Notas da guitarra">
          {notes.map(note => (
            <button key={note.label} type="button" aria-label={`Tocar ${note.label}`}
              data-active={activeNote === note.label} onClick={() => playNote(note)}>
              {note.label}
            </button>
          ))}
        </div>
        {audioError && <p role="status">{audioError}</p>}
      </figure>
    </section>
  )
}
