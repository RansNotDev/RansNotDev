const experiences = [
  {
    id: 5,
    title: 'Associate Software Engineer',
    period: '2026 — Present',
    desc: 'I map source fields to SAP S/4HANA, clean records and check the results after import.',
  },
  {
    id: 4,
    title: 'Data Entry Associate',
    period: '2026',
    desc: 'I checked billing records and investigated mismatches in the data.',
  },
  {
    id: 3,
    title: 'Customer Service Representative',
    period: '2025 — 2026',
    desc: 'I helped customers resolve issues and documented each interaction for the support team.',
  },
  {
    id: 2,
    title: 'Freelance Web Developer',
    period: '2022 — Present',
    desc: 'I build client portals and booking systems with React, PHP and MySQL.',
  },
  {
    id: 1,
    title: 'BS Information Technology (BSIT)',
    period: '2021 — 2025',
    desc: 'I studied systems analysis, relational database design and software engineering.',
  },
]

import TechStack from './TechStack'
import './AboutSection.css'

export default function AboutSection() {
  return (
    <section id="about" className="career">
      <h2>Experience & education</h2>
      <ol>
        {experiences.map(item => (
          <li key={item.id}>
            <span>{item.period}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <details className="toolDirectory">
        <summary>Tools I use</summary>
        <TechStack />
      </details>
    </section>
  )
}
