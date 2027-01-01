import { useState, useEffect, useRef } from 'react'
import { Header, Sidebar, Tool } from './components/MailNav'
import { Welcome, MailRow, Reader } from './components/MailContent'
import ResumeAccess from './components/ResumeAccess'
import Icon from './components/Icon'
import Compose from './components/Compose'
import Chat from './components/Chat'
import { filterMail, folders, labels, messages } from './data/mail'
import './App.css'

const pageSize = 12
const tabs = ['inbox', 'projects', 'certifications', 'articles']
const mobile = window.matchMedia('(max-width: 840px)')
const route = () => window.location.hash.slice(1) || 'inbox'
const findItem = id => messages.find(item => item.id === id)
function storedIds(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]').filter(findItem)
  } catch { return [] }
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light')
  const [menu, setMenu] = useState(!mobile.matches)
  const [current, setCurrent] = useState(route)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState([])
  const [read, setRead] = useState(() => storedIds('mail-read'))
  const [stars, setStars] = useState(() => storedIds('mail-stars'))
  const [compact, setCompact] = useState(false)
  const [composeOpen, setComposeOpen] = useState(false)
  const resumeDialog = useRef(null)
  const requestResume = () => resumeDialog.current.showModal()
  const scroller = useRef(null)
  const item = findItem(current)
  const [source, setSource] = useState('inbox')
  const folder = item ? source : Object.hasOwn(folders, current) || Object.hasOwn(labels, current) ? current : 'inbox'
  const results = filterMail(query ? 'inbox' : folder, query, stars)
  const lastPage = Math.max(0, Math.ceil(results.length / pageSize) - 1)
  const start = Math.min(page, lastPage) * pageSize
  const welcome = !query && folder === 'inbox' && start === 0
  const rows = results.slice(start, start + pageSize).filter(row => !welcome || row.id !== 'about')
  const sequence = item && !results.includes(item) ? [item] : results
  const index = sequence.indexOf(item)
  const ask = () => window.dispatchEvent(new Event('open-notdev-ai'))
  const closeMenu = () => { if (mobile.matches) setMenu(false) }
  const compose = () => { closeMenu(); setComposeOpen(true) }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  useEffect(() => { localStorage.setItem('mail-read', JSON.stringify(read)) }, [read])
  useEffect(() => { localStorage.setItem('mail-stars', JSON.stringify(stars)) }, [stars])

  useEffect(() => {
    function navigate() {
      const next = route()
      if (next === 'contact') {
        setComposeOpen(true)
        history.replaceState(null, '', '#inbox')
      }
      if (next === 'about') {
        setQuery('')
        setSource('inbox')
      }
      if (!findItem(next)) {
        setPage(0)
        setQuery('')
      }
      closeMenu()
      setCurrent(route())
    }
    const resize = () => setMenu(!mobile.matches)
    const escape = e => { if (e.key === 'Escape') closeMenu() }
    navigate()
    window.addEventListener('hashchange', navigate)
    window.addEventListener('keydown', escape)
    mobile.addEventListener('change', resize)
    return () => {
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('keydown', escape)
      mobile.removeEventListener('change', resize)
    }
  }, [])

  useEffect(() => {
    if (!item) setSource(folder)
    else setRead(prev => prev.includes(item.id) ? prev : [...prev, item.id])
    setSelected([])
    scroller.current.scrollTop = 0
  }, [item, folder, query, start])

  function search(value) {
    setQuery(value)
    setPage(0)
    history.replaceState(null, '', '#inbox')
    setCurrent('inbox')
  }
  function back() {
    history.replaceState(null, '', '#' + folder)
    setCurrent(folder)
    setPage(Math.max(0, Math.floor(index / pageSize)))
  }
  function toggle(id) {
    setSelected([])
    setStars(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }
  const target = selected.length ? selected : rows.map(row => row.id)
  const markRead = target.some(id => !read.includes(id))
  function mark() {
    setRead(markRead ? [...new Set([...read, ...target])] : read.filter(id => !target.includes(id)))
    setSelected([])
  }

  return (
    <div className={'app' + (menu ? ' menuOpen' : '') + (compact ? ' compact' : '')}>
      <Header {...{ theme, query, search, ask, menu }} toggleMenu={() => setMenu(!menu)}
        toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}/>
      {menu && <>
        <button className="scrim" onClick={closeMenu} aria-label="Close navigation"/>
        <Sidebar folder={item?.id === 'about' ? 'about' : folder} unread={messages.length - read.length}
          stars={stars} compose={compose} requestResume={requestResume} close={() => { setQuery(''); setPage(0); closeMenu() }}/>
      </>}
      <main>
        <div className="toolbar">
          {item ? <Tool name="back" title="Back to list" onClick={back}/> : <>
            <input aria-label="Select page" type="checkbox" checked={!!rows.length && rows.every(r => selected.includes(r.id))}
              ref={node => { if (node) node.indeterminate = selected.length > 0 && selected.length < rows.length }}
              disabled={!rows.length} onChange={e => setSelected(e.target.checked ? rows.map(r => r.id) : [])}/>
            <Tool name={markRead ? 'read' : 'mail'} title={'Mark ' + (selected.length ? 'selection' : 'page') + (markRead ? ' as read' : ' as unread')} disabled={!rows.length} onClick={mark}/>
            <Tool name="sort" title={compact ? 'Comfortable spacing' : 'Compact spacing'} aria-pressed={compact} onClick={() => setCompact(!compact)}/>
            {selected.length > 0 && <span>{selected.length} selected</span>}
          </>}
          <span className="counter">{item ? index + 1 : results.length ? (start + 1) + '–' + Math.min(start + pageSize, results.length) : 0} of {sequence.length}</span>
          <Tool name="left" title={item ? 'Previous message' : 'Previous page'} disabled={item ? index <= 0 : !start}
            onClick={() => item ? location.hash = sequence[index - 1].id : setPage(start / pageSize - 1)}/>
          <Tool name="right" title={item ? 'Next message' : 'Next page'} disabled={item ? index < 0 || index >= sequence.length - 1 : start / pageSize >= lastPage}
            onClick={() => item ? location.hash = sequence[index + 1].id : setPage(start / pageSize + 1)}/>
        </div>
        <div ref={scroller} className="scroll">
          {item ? <Reader {...{item, compose, ask, requestResume, stars, toggle}}/> : <>
            {!query && tabs.includes(folder) ?
              <nav className="tabs" aria-label="Inbox categories">
                {tabs.map(id => <a href={'#' + id} key={id} aria-current={folder === id ? 'page' : undefined} onClick={() => setPage(0)}>
                  <Icon name={folders[id][1]} size={19}/>{id === 'inbox' ? 'Primary' : folders[id][0]}
                </a>)}
              </nav> : <h1 className="listTitle">{query ? 'Search results' : (folders[folder] || labels[folder])[0]}</h1>}
            {welcome && <Welcome compose={compose} requestResume={requestResume}/>}
            {rows.map(row => <MailRow key={row.id} item={row} read={read.includes(row.id)}
              checked={selected.includes(row.id)} stars={stars} toggle={toggle}
              select={() => setSelected(prev => prev.includes(row.id) ? prev.filter(x => x !== row.id) : [...prev, row.id])}/>)}
            {!rows.length && <p className="empty">{query ? 'No matches. Try SAP, React or SQL.' : 'Star a message to save it here.'}</p>}
          </>}
        </div>
      </main>
      <button className="mobileCompose compose" aria-label="Compose" onClick={compose}><Icon name="edit"/></button>
      <Compose open={composeOpen} close={() => setComposeOpen(false)}/>
      <ResumeAccess dialog={resumeDialog}/>
      <Chat/>
    </div>
  )
}
