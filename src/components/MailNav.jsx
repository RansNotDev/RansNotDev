import Icon from './Icon'
import { folders, labels, messages } from '../data/mail'
import { socialLinks } from '../data/socials'

export function Tool({ name, title, ...props }) {
  return <button type="button" className="icon" aria-label={title} title={title} {...props}><Icon name={name} size={20}/></button>
}

export function Header({ query, search, menu, toggleMenu, theme, toggleTheme, ask }) {
  return (
    <header className="topbar">
      <div className="brand">
        <Tool name="menu" title="Toggle navigation" aria-expanded={menu} onClick={toggleMenu}/>
        <a href="#inbox" onClick={() => search('')} aria-label="My Portfolio home">
          <svg width="36" height="30" viewBox="0 0 36 30" aria-hidden="true">
            <path fill="#4285f4" d="M1 7L9 12V28H4Q1 28 1 25Z"/>
            <path fill="#34a853" d="M35 7L27 12V28H32Q35 28 35 25Z"/>
            <path fill="#ea4335" d="M9 4L18 11L27 4V14L18 21L9 14Z"/>
            <path fill="#c5221f" d="M1 8V5Q1 -2 9 4V14Z"/>
            <path fill="#fbbc04" d="M35 8V5Q35 -2 27 4V14Z"/>
          </svg>
          <span>My Portfolio</span>
        </a>
      </div>
      <div className="search" role="search">
        <Icon name="search" size={21}/>
        <input aria-label="Search portfolio" placeholder="Search portfolio" value={query}
          onChange={e => search(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') search('') }}/>
        {query && <Tool name="close" title="Clear search" onClick={() => search('')}/>}
      </div>
      <div className="topActions">
        <button className="ask" aria-label="Ask the portfolio assistant" onClick={ask}><Icon name="message" size={20}/><span>Ask Rany’s AI</span></button>
        <Tool name={theme === 'light' ? 'moon' : 'sun'} title="Toggle theme" onClick={toggleTheme}/>
        <a href="#about"><img src="/profile-dark.webp" alt="About Rany"/></a>
      </div>
    </header>
  )
}

export function Sidebar({ folder, unread, stars, compose, close, requestResume }) {
  return (
    <aside aria-label="Portfolio navigation">
      <button className="compose" onClick={compose}><Icon name="edit" size={21}/>Compose</button>
      <nav onClick={close}>
        {['inbox', 'starred', 'about', 'experience', 'projects', 'certifications', 'articles'].map(id => {
          const count = id === 'inbox' ? unread : id === 'starred' ? stars.length : messages.filter(m => m.folder === id).length
          return <a key={id} aria-current={folder === id ? 'page' : undefined} href={'#' + id}>
            <Icon name={folders[id][1]} size={19}/>{folders[id][0]}{count > 0 && id !== 'about' && <small>{count}</small>}
          </a>
        })}
        <button className="resumeNav" onClick={requestResume} aria-haspopup="dialog"><Icon name="lock" size={19}/>Request résumé</button>
        <h2>Labels</h2>
        {Object.entries(labels).map(([id, [title, color]]) =>
          <a key={id} href={'#' + id} aria-current={folder === id ? 'page' : undefined}>
            <span style={{ color }}><Icon name="label" size={18}/></span>{title}
          </a>)}
        <h2>Connect</h2>
        {socialLinks.map(link => <a key={link.name} href={link.url} target="_blank" rel="noreferrer">
          <Icon name={link.icon} size={17}/>{link.name}<Icon name="external" size={15}/>
        </a>)}
      </nav>
    </aside>
  )
}
