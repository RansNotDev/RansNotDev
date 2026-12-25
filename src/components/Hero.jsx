import { useState } from 'react'
import { RESUME, socialLinks } from '../data/socials'
import './Hero.css'

export default function Hero() {
  const [shades, setShades] = useState(false)

  return (
    <section className="intro" id="hero">
      <h1><img src="/cavite.svg" alt="Rany Boy Templado" width="1200" height="350" /></h1>
      <div className="bio">
        <button className="portrait" onClick={() => setShades(!shades)}
          aria-pressed={shades} aria-label="Toggle sunglasses" title="Toggle sunglasses">
          <img src={shades ? '/profile_lightmode.png' : '/profile-dark.webp'} alt="Rany" />
        </button>
        <div>
          <p className="role">Associate Software Engineer <span>in Cavite, Philippines</span></p>
          <p>I move data into SAP S/4HANA and check it against the original records.
            Outside that work, I build web apps for dental clinics and real estate teams.</p>
        </div>
        <div className="actions">
          <a href={RESUME} target="_blank" rel="noreferrer">Résumé (PDF) ↗</a>
          {socialLinks.slice(0, 2).map(link => (
            <a key={link.name} href={link.url}>{link.name} ↗</a>
          ))}
        </div>
      </div>
    </section>
  )
}
