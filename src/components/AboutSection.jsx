const experiences = [
  {
    id: 5,
    title: 'Associate Software Engineer',
    period: '2026 — Present',
    desc: 'I map source fields to SAP S/4HANA, clean records and check the results after import.',
    tags: ['SAP S/4HANA', 'LTMC / LTMOM', 'Data Cleansing'],
    current: true,
  },
  {
    id: 4,
    title: 'Data Entry Associate',
    period: '2026',
    desc: 'I checked billing records and investigated mismatches in the data.',
    tags: ['Data Operations', 'Excel Automation', 'Audit'],
  },
  {
    id: 3,
    title: 'Customer Service Representative',
    period: '2025 — 2026',
    desc: 'I helped customers resolve issues and documented each interaction for the support team.',
    tags: ['Support', 'CRM Systems', 'Communication'],
  },
  {
    id: 2,
    title: 'Freelance Web Developer',
    period: '2022 — Present',
    desc: 'I build client portals and booking systems with React, PHP and MySQL.',
    tags: ['React', 'PHP', 'MySQL', 'Full-Stack'],
  },
  {
    id: 1,
    title: 'BS Information Technology (BSIT)',
    period: '2021 — 2025',
    desc: 'I studied systems analysis, relational database design and software engineering.',
    tags: ['Systems Analysis', 'Database Design', 'Software Engineering'],
  },
]

import TechStack from './TechStack'
import './AboutSection.css'

export default function AboutSection() {
  return (
    <section id="about" className="career">
      <h2>Experience & education</h2>
      {experiences.map((item) => (
        <details key={item.id}>
          <summary>
            {item.title}
            <small>{item.period}</small>
          </summary>
          <p>{item.desc}</p>
        </details>
      ))}
      <details className="toolDirectory">
        <summary>Tools I use <small>Browse by category</small></summary>
        <TechStack />
      </details>
    </section>
  )
}
