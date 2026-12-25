import { useState } from 'react'
import './Projects.css'

import { projects } from '../data/projects'

export default function Projects() {
  const [index, setIndex] = useState(0)
  const [title, category, image, description, stack] = projects[index]
  return (
    <section id="projects" className="work">
      <h2>Selected work</h2>
      <div className="workIndex" role="group" aria-label="Choose a project">
        {projects.map(([name], i) => (
          <button key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {name}
          </button>
        ))}
      </div>
      <article key={title} aria-live="polite">
        <div className="preview">
          {image ? (
            <img
              loading="lazy"
              src={'/projects/' + image + '.png'}
              alt={title + ' interface'}
            />
          ) : (
            <code>Video input → YOLO → OpenCV</code>
          )}
        </div>
        <div>
          <small>{category}</small>
          <h3>{title}</h3>
          <p>{description}</p>
          <strong>{stack}</strong>
          {title === 'AI gateway' && (
            <button
              onClick={() => window.dispatchEvent(new Event('open-notdev-ai'))}
            >
              Try chat ↗
            </button>
          )}
        </div>
      </article>
    </section>
  )
}
