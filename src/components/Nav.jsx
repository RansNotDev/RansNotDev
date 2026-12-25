import Icon from './Icon'
import './Nav.css'

export default function Nav({ theme, toggleTheme }) {
  return (
    <header className="mast">
      <a href="#hero" className="logo" aria-label="Rany Templado home">
        RansNotDev
      </a>
      <nav>
        <a href="#projects">Work</a>
        <a href="#about">About</a>
        <a href="#certifications">Credentials</a>
        <a href="#articles">Writing</a>
        <button className="ask" aria-haspopup="dialog" title="Ask about Rany (Ctrl or ⌘ + K)"
          onClick={() => window.dispatchEvent(new Event('open-notdev-ai'))}>Ask</button>
      </nav>
      <button aria-label="Toggle color theme" onClick={toggleTheme}>
        <Icon name={theme === 'light' ? 'moon' : 'sun'} size={20} />
      </button>
      <a className="contactLink" href="#contact">
        Get in touch{' '}
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3 13 13 3M3 3h10v10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </a>
    </header>
  )
}
