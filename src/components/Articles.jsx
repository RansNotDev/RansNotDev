import { useEffect, useRef, useState } from 'react'
import { articles, articleCategories } from '../data/articles'
import './Articles.css'

function ArticleBody({ blocks }) {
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

export default function Articles() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeArticle, setActiveArticle] = useState(null)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)

  // Reader modal: Escape to close, lock scroll, restore focus
  useEffect(() => {
    if (!activeArticle) return undefined
    const handleKey = (e) => { if (e.key === 'Escape') setActiveArticle(null) }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
      triggerRef.current?.focus()
    }
  }, [activeArticle])

  function openArticle(article, e) {
    if (e) triggerRef.current = e.currentTarget
    setActiveArticle(article)
  }

  const filtered = activeCategory === 'all'
    ? articles
    : articles.filter(a => a.category === activeCategory)

  return (
    <section className="directory" id="articles">
      <div className="directoryHeader">
        <h2>Writing</h2>
        <select aria-label="Filter writing" value={activeCategory} onChange={e => setActiveCategory(e.target.value)}>
          {articleCategories.map(cat => <option key={cat.id} value={cat.id}>{cat.label}</option>)}
        </select>
      </div>
      <div className="directoryRows">
        {filtered.map(article => (
          <button key={article.number} onClick={e => openArticle(article, e)}>
            <span>Part {article.number}</span>
            <strong>{article.title}</strong>
            <span>{article.readTime} ↗</span>
          </button>
        ))}
      </div>

      {activeArticle && (
        <div className="articles-reader" onClick={() => setActiveArticle(null)}>
          <div
            className="articles-reader__container"
            role="dialog"
            aria-modal="true"
            aria-label={activeArticle.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="articles-reader__bar">
              <div className="articles-reader__dots" aria-hidden="true">
                <span /><span /><span />
              </div>
              <span className="articles-reader__bar-title">Part {activeArticle.number} · {activeArticle.readTime}</span>
              <button
                ref={closeRef}
                className="articles-reader__close"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
              >
                ✕
              </button>
            </div>

            <div className="articles-reader__scroll">
              <span className="articles-reader__cat">{activeArticle.categoryLabel}</span>
              <h2 className="articles-reader__title">{activeArticle.title}</h2>
              <p className="articles-reader__byline">
                By Rany Boy Templado · <em>{activeArticle.readTime}</em>
              </p>

              <blockquote className="articles-reader__takeaway">
                <strong>Key Takeaway:</strong> {activeArticle.takeaway}
              </blockquote>

              <ArticleBody blocks={activeArticle.body} />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
