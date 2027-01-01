import { projects } from './projects.js'
import { articles } from './articles.js'
import { experiences } from './experiences.js'
import { certifications } from './certifications.js'
import { EMAIL } from './socials.js'

export const folders = {
  inbox: ['Inbox', 'inbox'],
  starred: ['Starred', 'star'],
  about: ['About me', 'person'],
  projects: ['Projects', 'code'],
  experience: ['Experience', 'case'],
  certifications: ['Credentials', 'award'],
  articles: ['Writing', 'article'],
}

export const labels = {
  sap: ['SAP & Data', '#4285f4'],
  web: ['Web development', '#16a475'],
  ai: ['AI & Vision', '#a56aec'],
}

const projectInfo = {
  'sap-migration': ['sap', 'Migrating legacy data into SAP S/4HANA'],
  physicapital: ['web', 'A dashboard for money and movement'],
  'real-estate': ['web', 'Property listings and viewing requests'],
  'dental-clinic': ['web', 'Booking appointments at a dental clinic'],
  'ai-gateway': ['ai', 'How this portfolio assistant stays online'],
  'object-tracking': ['ai', 'Tracking objects in live video with YOLO'],
}

export const intro = {
  id: 'about', folder: 'about', sender: 'Rany Boy Templado',
  title: 'Hi, I’m Rany Boy Templado',
  summary: 'Associate Software Engineer in Cavite, Philippines. I work on SAP S/4HANA data migration and build web apps with React, PHP and MySQL.',
  category: 'Résumé access', email: EMAIL,
}

export const messages = [
  intro,
  ...projects.map(([sender, category, image, summary, stack]) => {
    const id = image || 'object-tracking'
    const [label, title] = projectInfo[id]
    return { id, folder: 'projects', sender, title, label, category, stack, summary,
      attachment: image ? '/projects/' + image + '.png' : null }
  }),
  ...experiences.map(item => ({
    id: 'role-' + item.id, folder: 'experience', sender: item.period,
    title: item.title, summary: item.desc,
  })),
  ...articles.map(item => ({
    id: 'note-' + item.id, folder: 'articles', sender: 'Career notes ' + item.number,
    title: item.title, summary: item.excerpt, article: item, category: item.readTime,
  })),
  ...certifications.map(item => ({
    id: 'credential-' + item.id, folder: 'certifications', sender: item.issuer,
    title: item.title, summary: item.issuer + ' credential', attachment: item.image, verify: item.externalUrl,
  })),
]

export function filterMail(folder, query, stars) {
  const words = query.toLowerCase().trim().split(/\s+/)
  return messages.filter(item => {
    if (folder === 'starred' && !stars.includes(item.id)) return false
    if (folder in labels && item.label !== folder) return false
    if (folder in folders && !['inbox', 'starred'].includes(folder) && item.folder !== folder) return false
    const content = [item.sender, item.summary, item.title, item.category, item.stack,
      item.email, folders[item.folder][0], labels[item.label]?.[0], item.article?.categoryLabel,
      item.attachment?.split('/').pop()].join(' ').toLowerCase()
    return words.every(word => content.includes(word))
  })
}
