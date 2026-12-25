import { useState, useEffect } from 'react'
import { socialLinks } from '../data/socials'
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
          I help teams move data into SAP S/4HANA and build web apps for
          everything from clinic bookings to property listings.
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
          <button
            onClick={() => window.dispatchEvent(new Event('open-notdev-ai'))}
            aria-label="Ask my AI assistant"
            title="Ask my AI assistant"
          >
            <Icon name="message" />
          </button>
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
          <span aria-hidden="true">
            +<i>+</i>
          </span>
          <b>↻ Switch look</b>
        </button>
        <figcaption>
          Cavite, Philippines <time>{time} PHT</time>
        </figcaption>
      </figure>
    </section>
  )
}
