import { EMAIL, RESUME, socialLinks } from './socials.js'
import { projects } from './projects.js'

const bio = `Rany Boy Templado is a BS Information Technology graduate and self-taught developer based in Trece Martires City, Cavite, Philippines. He works as an Associate Software Engineer specializing in SAP Data Migration and also builds web applications.`
const sap = `His current engineering focus is SAP Data Migration: source-to-target mapping, data validation, cleansing, ETL concepts, enterprise workflows, and ABAP fundamentals.`
const skills = `Frontend: HTML5, CSS3, JavaScript, React, and Bootstrap. Backend and data: PHP, Python, Java, C++, MySQL, and REST APIs. Workflow: Git, GitHub, VS Code, Vite, Excel, n8n and Zapier.`
const experience = `His path includes customer support, data operations, freelance web development, and software engineering. That background contributes practical communication, documentation, data-quality, and problem-solving skills.`
const degree = `He completed a Bachelor of Science in Information Technology in 2025, with study in systems analysis, databases, software development, and web technologies.`
const certs = `Certifications and learning achievements include AI Engineer for Developers Associate, HackerRank JavaScript, SQL, Java and Problem Solving basics, freeCodeCamp Responsive Web Design and Front End Development Libraries, and CodeChum National Programming Challenge participation.`
const availability = `Rany is open to suitable software engineering, web development, SAP data, freelance, and remote opportunities.`

const contact = [
  `[${EMAIL}](mailto:${EMAIL})`,
  ...socialLinks.map(link => `[${link.name}](${link.url})`),
  `[Request résumé access](${RESUME})`,
].join(' · ')

const details = projects.map(([title, category, , description, tools]) =>
  `**${title}** — ${category}. ${description} Tools: ${tools}.`
)

export const PORTFOLIO_CONTEXT = [
  bio, sap, skills, ...details, experience, degree, certs, availability, contact,
  'The résumé is restricted. Request Viewer access on Google Drive and use the same Google account after approval.',
].join('\n\n')

// Only called after scope checks. Keep useful answers available without a model.
export function portfolioAnswer(question) {
  if (/r[eé]sum[eé]|\bcv\b/i.test(question)) {
    return 'Sign in to Google Drive with the email you want to use, then request Viewer access. Once Rany approves, open the same link with that account.\n\n' + contact
  }
  if (/contact|reach|e-?mail|github|linkedin|instagram|hire|hiring|available|availability|open to work/i.test(question)) {
    return availability + '\n\n' + contact
  }
  if (/certificat|credentials/i.test(question)) return certs
  if (/education|degree|graduate/i.test(question)) return degree
  const matches = details.filter((_, i) => projects[i][5].test(question))
  if (matches.length) return matches.join('\n\n')
  if (/projects?|built/i.test(question)) {
    return projects.map(([title, category]) => `- **${title}** — ${category}`).join('\n')
  }
  if (/background|experience|summary|freelanc/i.test(question)) return [bio, experience, skills].join('\n\n')
  if (/skills|stack|tools|automation|technologies|languages|react|php|mysql|python|javascript|sql/i.test(question)) return skills
  if (/who|where|based|location|about|rany|templado|what does he do|what do you do/i.test(question)) return bio
  return 'Live answers are unavailable. I can still look up Rany’s projects, skills, education, and contact details.'
}
