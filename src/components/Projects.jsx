import { useEffect, useState } from 'react'
import { projects } from '../data/projects'
import './Projects.css'

const projectId = project => project[2] || 'object-tracking'

export default function Projects() {
  const [selected, setSelected] = useState(() => {
    const id = location.hash.slice(1)
    return projects.some(project => projectId(project) === id) ? id : 'sap-migration'
  })

  useEffect(() => {
    function followLink() {
      const id = location.hash.slice(1)
      if (!projects.some(project => projectId(project) === id)) return
      setSelected(id)
      requestAnimationFrame(() => document.getElementById('projects')?.scrollIntoView())
    }
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])

  return (
    <section id="projects" className="work">
      <h2>Selected work</h2>
      <div className="projectList">
        {projects.map(project => {
          const [title, category, image, description, stack] = project
          const id = projectId(project)
          const active = selected === id
          return (
            <article key={id}>
              <h3 id={id + '-title'}>
                <button aria-pressed={active} aria-controls={id + '-detail'} onClick={() => {
                  setSelected(id)
                  if (window.matchMedia('(max-width: 760px)').matches) {
                    requestAnimationFrame(() => document.getElementById(id + '-title')?.scrollIntoView())
                  }
                  history.replaceState(null, '', '#' + id)
                }}>
                  {title}
                  <span>{category}</span>
                </button>
              </h3>
              <div hidden={!active} id={id + '-detail'} className="projectDetail">
                {active && (
                  <>
                    {image && (
                      <a className="projectImage" href={'/projects/' + image + '.png'} target="_blank" rel="noreferrer">
                        <img src={'/projects/' + image + '.png'} alt={'Enlarge ' + title + ' preview'} />
                      </a>
                    )}
                    <p>{description}</p>
                    <small>{stack}</small>
                    {id === 'ai-gateway' && (
                      <button onClick={() => window.dispatchEvent(new Event('open-notdev-ai'))}>Try the assistant ↗</button>
                    )}
                  </>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
