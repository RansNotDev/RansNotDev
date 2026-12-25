import { useEffect, useRef, useState } from 'react'
import './Certifications.css'

const categories = [
  { id: 'all', label: 'All Credentials' },
  { id: 'ai-data', label: 'AI, Cloud & Data' },
  { id: 'swe', label: 'Software Engineering' },
  { id: 'web', label: 'Web & Frontend' },
]

const certifications = [
  {
    id: 1,
    title: 'AI Engineer for Developers Associate',
    category: 'ai-data',
    issuer: 'DataCamp',
    credentialId: 'AIEDA0017740117938',
    image: '/certificates/AIengineerDevelopersassociatecertificate-1.png',
    externalUrl: 'https://www.datacamp.com/certificate/AIEDA0017740117938',
  },
  {
    id: 2,
    title: 'AWS AI Practitioner Specialization',
    category: 'ai-data',
    issuer: 'AWS & Udacity',
    credentialId: 'AWS-AIP-2024',
    image: '/certificates/udacityawsaipractioner.png',
    externalUrl: null,
  },
  {
    id: 3,
    title: 'Reinvention with Agentic AI',
    category: 'ai-data',
    issuer: 'Enterprise AI',
    credentialId: 'AGENTIC-AI-2024',
    image: '/certificates/reinventionwithagenticai.jpg',
    externalUrl: null,
  },
  {
    id: 4,
    title: 'Software Engineer Role Certification',
    category: 'swe',
    issuer: 'HackerRank',
    credentialId: 'HR-SWE-ROLE',
    image: '/certificates/softwareengineerrole.png',
    externalUrl: null,
  },
  {
    id: 5,
    title: 'SQL (Basic)',
    category: 'ai-data',
    issuer: 'HackerRank',
    credentialId: '7e3c14302fd7',
    image: '/certificates/sqlbasic.png',
    externalUrl: 'https://www.hackerrank.com/certificates/7e3c14302fd7',
  },
  {
    id: 6,
    title: 'Problem Solving (Basic)',
    category: 'swe',
    issuer: 'HackerRank',
    credentialId: '14230d101784',
    image: '/certificates/problemsolvingbasic.png',
    externalUrl: 'https://www.hackerrank.com/certificates/14230d101784',
  },
  {
    id: 7,
    title: 'JavaScript (Basic)',
    category: 'web',
    issuer: 'HackerRank',
    credentialId: '2e7b687cd1ed',
    image: '/certificates/javascriptbasic.png',
    externalUrl: 'https://www.hackerrank.com/certificates/2e7b687cd1ed',
  },
  {
    id: 8,
    title: 'Java (Basic)',
    category: 'swe',
    issuer: 'HackerRank',
    credentialId: '7725b91e13dc',
    image: '/certificates/javabasic.png',
    externalUrl: 'https://www.hackerrank.com/certificates/7725b91e13dc',
  },
  {
    id: 9,
    title: 'Front End Development Libraries',
    category: 'web',
    issuer: 'freeCodeCamp',
    credentialId: 'fcc-fedl-cert',
    image: '/certificates/frontendlibraries.png',
    externalUrl: 'https://www.freecodecamp.org/certification/fcc-front-end-libraries',
  },
  {
    id: 10,
    title: 'Responsive Web Design',
    category: 'web',
    issuer: 'freeCodeCamp',
    credentialId: 'fcc-rwd-cert',
    image: '/certificates/legacy_responsive_cert.png',
    externalUrl: 'https://www.freecodecamp.org/certification/fcc-responsive-web-design',
  },
  {
    id: 11,
    title: 'CodeChum National Programming Challenge 2024',
    category: 'swe',
    issuer: 'CodeChum',
    credentialId: 'CC-NAT-2024',
    image: '/certificates/certificate_codechum.png',
    externalUrl: null,
  },
]

export default function Certifications() {
  const [expanded, setExpanded] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeImageCert, setActiveImageCert] = useState(null)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)

  // Modal: Escape to close, lock scroll
  useEffect(() => {
    if (!activeImageCert) return
    const handleKey = (e) => { if (e.key === 'Escape') setActiveImageCert(null) }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
      triggerRef.current?.focus()
    }
  }, [activeImageCert])

  function handleOpenLightbox(cert, e) {
    if (e) triggerRef.current = e.currentTarget
    setActiveImageCert(cert)
  }

  const filteredCerts = activeCategory === 'all'
    ? certifications
    : certifications.filter(c => c.category === activeCategory)

  const showAll = expanded || activeCategory !== 'all'
  const visible = showAll ? filteredCerts : certifications.filter(c => [1, 4, 5, 10].includes(c.id))

  return (
    <section className="directory" id="certifications">
      <div className="directoryHeader">
        <h2>Credentials</h2>
        <select aria-label="Filter credentials" value={activeCategory} onChange={e => setActiveCategory(e.target.value)}>
          {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.label}</option>)}
        </select>
      </div>
      <div className="directoryRows">
        {visible.map(cert => (
          <button key={cert.id} onClick={e => handleOpenLightbox(cert, e)}>
            <span>{cert.issuer}</span>
            <strong>{cert.title}</strong>
            <span>View certificate ↗</span>
          </button>
        ))}
      </div>

      {activeCategory === 'all' && (
        <button className="moreCerts" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer credentials' : 'See all ' + certifications.length + ' credentials'}
        </button>
      )}
      {activeImageCert && (
        <div className="certs-modal" onClick={() => setActiveImageCert(null)}>
          <div
            className="certs-modal__container"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeImageCert.title} certificate image`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="certs-modal__header">
              <span className="certs-modal__title">
                {activeImageCert.title} · {activeImageCert.issuer} ({activeImageCert.credentialId})
              </span>
              <div className="certs-modal__actions">
                <a
                  href={activeImageCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certs-modal__external"
                  title="Open original full-size image in new tab"
                >
                  Full Size ↗
                </a>
                {activeImageCert.externalUrl && (
                  <a
                    href={activeImageCert.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certs-modal__external"
                  >
                    Verify Online ↗
                  </a>
                )}
                <button
                  ref={closeRef}
                  className="certs-modal__close"
                  onClick={() => setActiveImageCert(null)}
                  aria-label="Close certificate lightbox"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="certs-modal__body">
              <div className="certs-modal__img-container">
                <img
                  src={activeImageCert.image}
                  alt={`${activeImageCert.title} full certificate`}
                  className="certs-modal__img"
                />
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  )
}
