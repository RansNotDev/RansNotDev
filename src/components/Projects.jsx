import { useState } from 'react'
import './Projects.css'

const projects = [
  [
    'SAP S/4HANA',
    'Data migration',
    'sap-migration',
    'Map legacy fields to SAP, test validation rules before import and compare each migrated row with its source.',
    'LTMC / LTMOM, SQL',
  ],
  [
    'PhysiCapital',
    'Asset management',
    'physicapital',
    'Track physical assets, estimate their value and generate reports from a single investment dashboard.',
    'React, Node.js, Vite',
  ],
  [
    'Urban & Co.',
    'Real estate',
    'real-estate',
    'Clients reserve viewings, agents manage listings and administrators track transactions.',
    'PHP, MySQL, AJAX',
  ],
  [
    'DentalCare',
    'Clinic scheduling',
    'dental-clinic',
    'Check dentist availability before booking, send reminders and manage patient records by role.',
    'PHP, MySQL, Bootstrap',
  ],
  [
    'AI gateway',
    'Infrastructure',
    'ai-gateway',
    'The assistant on this site retries requests with another provider when a model times out or reaches a rate limit.',
    'Node.js, Vercel Functions',
  ],
  [
    'Object tracking',
    'Computer vision',
    null,
    'Detect and follow multiple objects in a live video feed with labeled bounding boxes.',
    'Python, YOLO, OpenCV',
  ],
]

export default function Projects() {
  const [index, setIndex] = useState(0)
  const [title, category, image, description, stack] = projects[index]
  const step = (delta) =>
    setIndex((i) => (i + delta + projects.length) % projects.length)
  return (
    <section id="projects" className="work">
      <div className="workBar">
        <h2>Selected work</h2>
        <small>
          0{index + 1} / 0{projects.length}
        </small>
        <button aria-label="Previous project" onClick={() => step(-1)}>
          ←
        </button>
        <button aria-label="Next project" onClick={() => step(1)}>
          →
        </button>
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
            <code>▣ YOLO + OpenCV</code>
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
