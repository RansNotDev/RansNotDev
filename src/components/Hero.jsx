import { useState, useEffect } from 'react'
import { RESUME, socialLinks } from '../data/socials'
import Icon from './Icon'
import './Hero.css'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Manila',
  hour: '2-digit',
  minute: '2-digit',
})
export default function Hero() {
  const [shades, setShades] = useState(false)
  const [time, setTime] = useState(() => clock.format())
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format()), 10000)
    return () => clearInterval(timer)
  }, [])
  return (
    <section className="intro" id="hero">
      <div>
        <div className="role">Associate Software Engineer</div>
        <h1>
          Rany Boy
          <br />
          Templado<span>.</span>
        </h1>
        <p>
          I map and check legacy data before it moves into SAP S/4HANA.
          I also build web apps for booking dental visits and property viewings.
        </p>
        <div className="actions">
          <a href="#projects">
            View work <span>↓</span>
          </a>
          {socialLinks.slice(0, 2).map((link) => (
            <a key={link.name} href={link.url} aria-label={link.name}>
              <Icon name={link.icon} size={22} />
            </a>
          ))}
          <a href={RESUME} target="_blank" rel="noreferrer">Résumé ↗</a>
        </div>
      </div>
      <figure>
        <button
          className="shot"
          onClick={() => setShades(!shades)}
          aria-pressed={shades}
          aria-label="Toggle sunglasses"
        >
          <img
            src={shades ? '/profile_lightmode.png' : '/profile_darkmode.png'}
            alt="Rany Boy Templado"
          />
          <b>{shades ? 'Remove shades' : 'Add shades'}</b>
        </button>
        <figcaption>
          Cavite, Philippines <time>{time} PHT</time>
        </figcaption>
      </figure>
    </section>
  )
}
