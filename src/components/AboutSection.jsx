const experiences = [
  {
    id: 5,
    title: 'Associate Software Engineer',
    period: '2026 — Present',
    desc: 'Specializing in SAP Data Migration, schema mapping, and validation pipelines for enterprise ERP workflows.',
    tags: ['SAP S/4HANA', 'LTMC / LTMOM', 'Data Cleansing'],
    current: true,
  },
  {
    id: 4,
    title: 'Data Entry Associate',
    period: '2026',
    desc: 'Processed high-volume billing records, investigated data discrepancies, and maintained enterprise quality.',
    tags: ['Data Operations', 'Excel Automation', 'Audit'],
  },
  {
    id: 3,
    title: 'Customer Service Representative',
    period: '2025 — 2026',
    desc: 'Resolved customer issues, documented interactions, and sharpened clear communication under pressure.',
    tags: ['Support', 'CRM Systems', 'Communication'],
  },
  {
    id: 2,
    title: 'Freelance Web Developer',
    period: '2022 — Present',
    desc: 'Architected and deployed responsive client portals, booking engines, and custom business solutions.',
    tags: ['React', 'PHP', 'MySQL', 'Full-Stack'],
  },
  {
    id: 1,
    title: 'BS Information Technology (BSIT)',
    period: '2021 — 2025',
    desc: 'Foundational degree in systems analysis, relational database design, and software engineering.',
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
      <TechStack />
    </section>
  )
}
