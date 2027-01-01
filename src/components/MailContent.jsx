import Icon from './Icon'
import TechStack from './TechStack'
import ArticleBody from './ArticleBody'
import { intro, labels } from '../data/mail'
import { socialLinks } from '../data/socials'

export function Welcome({ compose, requestResume }) {
  return (
    <section className="welcome">
      <a href="#about"><img src="/profile-dark.webp" alt="About Rany" /></a>
      <div>
        <h1><a href="#about">{intro.title}</a></h1>
        <p>Associate Software Engineer · Cavite, Philippines</p>
        <div className="quickLinks">
          <button onClick={requestResume} aria-haspopup="dialog"><Icon name="lock" size={16}/>Request résumé</button>
          <button onClick={compose}><Icon name="mail" size={17}/> Contact me</button>
        </div>
      </div>
      <svg className="plane" viewBox="0 0 256 120" fill="none" aria-hidden="true">
        <path d="M0 100Q51 115 78 82C105 46 57 44 63 74S144 108 176 54" stroke="#729ee9" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M139 34L241 9 183 57Z" fill="#aecbfa"/>
        <path d="M183 57L241 9 211 84Z" fill="#538bf5"/>
        <path d="M169 50L241 9 183 57 173 75Z" fill="#2263cb"/>
        <path d="M173 75L183 57 193 67Z" fill="#144d9c"/>
        <path d="M104 25h12m-6-6v12M231 94h10m-5-5v10" stroke="#f5b52b" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="125" cy="63" r="4" fill="#34a853"/><circle cx="70" cy="36" r="3" fill="#ea4335"/>
      </svg>
    </section>
  )
}

export function Star({ item, stars, toggle }) {
  const active = stars.includes(item.id)
  return <button className="icon star" title={active ? 'Unstar' : 'Star'} aria-label={'Star ' + item.title}
    aria-pressed={active} onClick={() => toggle(item.id)}><Icon name="star" size={19}/></button>
}

export function MailRow({ item, read, checked, select, ...star }) {
  return (
    <div className={'mailRow' + (read ? ' read' : '') + (checked ? ' selected' : '')}>
      <input type="checkbox" checked={checked} onChange={select} aria-label={'Select ' + item.title}/>
      <Star item={item} {...star}/>
      <a href={'#' + item.id} className="rowLink">
        <strong>{item.sender}</strong>
        <div className="subject">
          {item.label && <span className={'tag ' + item.label}>{labels[item.label][0]}</span>}
          {' '}<strong>{item.title}</strong> <span className="snippet">– {item.summary}</span>
        </div>
        <span className="meta">{item.attachment && <Icon name="clip" size={16}/>}{item.category || ''}</span>
      </a>
    </div>
  )
}

export function Reader({ item, compose, ask, requestResume, ...star }) {
  return (
    <article className="reader">
      <h1>{item.title}<Star item={item} {...star}/></h1>
      <div className="byline">
        <img src="/profile-dark.webp" alt="" />
        <div><strong>Rany Boy Templado</strong><p>{item.sender === intro.sender ? intro.email : item.sender}</p></div>
      </div>
      <div className="bodyText">
        {item.article ? <ArticleBody blocks={item.article.body}/> : <p>{item.summary}</p>}
        {item.stack && <p><strong>Tools</strong> · {item.stack}</p>}
        {item.id === 'about' && <>
          <p>I graduated in Information Technology in 2025. My background in customer support and billing taught me to investigate records that don’t match and explain what changed.</p>
          <p>I’m open to software engineering roles and freelance work.</p>
          <div className="quickLinks"><button onClick={requestResume} aria-haspopup="dialog"><Icon name="lock" size={16}/>Request résumé</button>{socialLinks.map(link => <a key={link.name} href={link.url}><Icon name={link.icon} size={16}/>{link.name}</a>)}</div>
        </>}
        {item.attachment && <a className="attachment" href={item.attachment} target="_blank" rel="noreferrer">
          <img src={item.attachment} alt={item.title}/>
          <span><Icon name="clip" size={17}/>Open full image ↗</span>
        </a>}
        {item.verify && <a href={item.verify}>Verify credential ↗</a>}
        {item.id === 'about' && <details><summary>Browse my tools</summary><TechStack/></details>}
        <div className="quickLinks"><button onClick={compose}><Icon name="mail" size={17}/>Email Rany</button><button onClick={ask}><Icon name="message" size={17}/>Ask the assistant</button></div>
      </div>
    </article>
  )
}
