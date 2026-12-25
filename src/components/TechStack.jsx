import { useState } from 'react'
import { techMeta } from './TechIcon'
import './TechStack.css'

const techCatalog = {
  'Enterprise': ['sap', 's4hana', 'sapgui', 'ltmc', 'ltmom'],
  'Automation': ['excel', 'n8n', 'zapier', 'python'],
  'Frontend': ['react', 'vite', 'js', 'html5', 'css', 'bootstrap'],
  'Backend': ['php', 'node', 'java', 'cpp'],
  'Database': ['mysql', 'sqlite', 'mongodb', 'firebase'],
  'Cloud': ['awsconsole', 's3', 'vercel', 'githubactions', 'kubernetes', 'linux'],
  'Tooling': ['git', 'github', 'vscode', 'jira', 'teams'],
  'AI assistants': ['windsurf', 'antigravity', 'codex', 'claude', 'cursor', 'copilot', 'hermes', 'gemini', 'grok', 'qwen', 'kiro'],
}

export default function TechStack() {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const groups = Object.entries(techCatalog).map(([category, keys]) => {
    const tools = keys.map(key => techMeta(key).title)
      .filter(title => (category + ' ' + title).toLowerCase().includes(query))
    return [category, tools]
  }).filter(([, tools]) => tools.length)

  return (
    <div className="tools">
      <input type="search" aria-label="Search tools" placeholder="Find a tool or category"
        value={search} onChange={e => setSearch(e.target.value)} />
      <dl>
        {groups.map(([category, tools]) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>{tools.join(', ')}</dd>
          </div>
        ))}
      </dl>
      {!groups.length && <p role="status">No tools match that search.</p>}
    </div>
  )
}
