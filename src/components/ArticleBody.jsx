export default function ArticleBody({ blocks }) {
  return (
    <div className="articles-reader__body">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h':
            return <h3 key={i} className="articles-reader__h">{block.text}</h3>
          case 'callout':
            return (
              <blockquote key={i} className="articles-reader__callout">
                {block.text}
              </blockquote>
            )
          case 'list':
            return (
              <ul key={i} className="articles-reader__list">
                {block.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            )
          case 'links':
            return (
              <div key={i} className="articles-reader__links">
                {block.items.map((link, j) => (
                  <a
                    key={j}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="articles-reader__link-card"
                  >
                    <span className="articles-reader__link-label">{link.label}</span>
                    {link.note && <span className="articles-reader__link-note">{link.note}</span>}
                    <span className="articles-reader__link-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )
          case 'next':
            return <p key={i} className="articles-reader__next">{block.text}</p>
          case 'p':
          default:
            return <p key={i} className="articles-reader__p">{block.text}</p>
        }
      })}
    </div>
  )
}
