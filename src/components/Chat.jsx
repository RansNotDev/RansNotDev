import { useState, useRef, useEffect } from 'react'
import { sendMessage } from '../services/ai'
import NotDevSprite from './NotDevSprite'
import './Chat.css'

const suggestions = ['Show me Rany’s projects', 'What is his SAP experience?', 'How can I contact Rany?']

function safeHref(value) {
  try {
    const url = new URL(value, window.location.origin)
    return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

function parseMarkdown(text) {
  const lines = text.split('\n')

  return lines.map((line, lineIndex) => {
    const isBullet = /^(\s*[-*•]|\s*\d+\.)\s+/.test(line)
    const cleanLine = isBullet ? line.replace(/^(\s*[-*•]|\s*\d+\.)\s+/, '') : line

    const parts = cleanLine.split(/(`[^`]+`|\[.+?\]\(.+?\)|\*\*.+?\*\*)/g)
    const parsedContent = parts.map((part, i) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return (
          <code key={i} className="chat-msg__inline-code">
            {part.slice(1, -1)}
          </code>
        )
      }
      const linkMatch = part.match(/^\[(.+?)\]\((.+?)\)$/)
      if (linkMatch) {
        const href = safeHref(linkMatch[2])
        if (!href) return linkMatch[1]
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="chat-msg__link"
          >
            {linkMatch[1]}
            <span className="chat-msg__link-arrow" aria-hidden="true">↗</span>
          </a>
        )
      }
      const boldMatch = part.match(/^\*\*(.+?)\*\*$/)
      if (boldMatch) {
        return <strong key={i} className="chat-msg__strong">{boldMatch[1]}</strong>
      }
      return part
    })

    if (isBullet) {
      return (
        <div key={lineIndex} className="chat-msg__list-item">
          <span className="chat-msg__bullet-point" aria-hidden="true">▹</span>
          <span>{parsedContent}</span>
        </div>
      )
    }

    return (
      <span key={lineIndex}>
        {parsedContent}
        {lineIndex < lines.length - 1 && <br />}
      </span>
    )
  })
}

const STORAGE_KEY_MESSAGES = 'notdev_chat_messages_v2'
const STORAGE_KEY_HISTORY = 'notdev_chat_history_v2'

const DEFAULT_MESSAGE = {
  role: 'model',
  text: "What would you like to know about Rany?",
  id: 0,
}

export default function Chat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MESSAGES)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(m => m.id === 0 ? DEFAULT_MESSAGE : m)
        }
      }
    } catch (e) {
      console.warn('Failed to restore chat messages from storage', e)
    }
    return [DEFAULT_MESSAGE]
  })
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) return parsed
      }
    } catch (e) {
      console.warn('Failed to restore chat history from storage', e)
    }
    return []
  })
  const [copiedId, setCopiedId] = useState(null)

  const dialog = useRef(null)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const idRef = useRef(
    messages.reduce((max, m) => Math.max(max, typeof m.id === 'number' ? m.id : 0), 0) + 1
  )

  // Persist messages across page reloads & closing chat
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MESSAGES, JSON.stringify(messages.slice(-60)))
    } catch (e) {
      console.warn('Failed to save chat messages', e)
    }
  }, [messages])

  // Persist conversation context for multi-turn coherence
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history))
    } catch (e) {
      console.warn('Failed to save chat history', e)
    }
  }, [history])

  useEffect(() => {
    if (open) {
      dialog.current.showModal()
      inputRef.current.focus()
    } else {
      dialog.current.close()
    }
  }, [open])

  useEffect(() => {
    if (open) {
      const list = bottomRef.current.parentElement
      list.scrollTop = list.scrollHeight
    }
  }, [open, messages, loading])

  // Keyboard shortcut listener (ESC to close, Ctrl+K / Cmd+K to toggle)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(prev => !prev)
      }
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [open])

  // Keep the latest handleSend (fresh history/loading) for the event listener below
  const sendRef = useRef(null)
  sendRef.current = handleSend

  // Support opening chat from other components via custom event
  useEffect(() => {
    const handleOpenAi = (e) => {
      setOpen(true)
      if (e.detail?.query) {
        sendRef.current(e.detail.query)
      }
    }
    window.addEventListener('open-notdev-ai', handleOpenAi)
    return () => window.removeEventListener('open-notdev-ai', handleOpenAi)
  }, [])

  function handleResetChat() {
    try {
      localStorage.removeItem(STORAGE_KEY_MESSAGES)
      localStorage.removeItem(STORAGE_KEY_HISTORY)
    } catch (e) {
      console.warn('Failed to clear chat storage', e)
    }
    setMessages([DEFAULT_MESSAGE])
    setHistory([])
    inputRef.current?.focus()
  }

  async function handleCopyMessage(id, text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.warn('Copy failed', err)
    }
  }

  async function handleSend(text) {
    const msg = (text ?? input).trim()
    if (!msg || loading) return

    inputRef.current?.focus()
    setInput('')
    // Never store or forward an old admin passphrase as a chat question.
    if (/^remove all time visit .+ here$/i.test(msg)) {
      setMessages(prev => [...prev, { role: 'model', text: 'This command has been retired.', id: idRef.current++ }])
      return
    }
    const userMsg = { role: 'user', text: msg, id: idRef.current++ }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)
    const answer = { role: 'model', id: idRef.current++ }
    try {
      const { text, source, refused } = await sendMessage(history, msg)
      setMessages(prev => [...prev, { ...answer, text, source }])
      if (!refused) {
        setHistory(prev => [...prev, { role: 'user', text: msg }, { role: 'model', text }].slice(-8))
      }
    } catch (error) {
      setMessages(prev => [...prev, { ...answer, error: true, text: error.message }])
    } finally {
      setLoading(false)
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <button aria-label="Ask about Rany" className="chat-fab" onClick={() => setOpen(true)}
        aria-haspopup="dialog" aria-controls="portfolio-chat" title="Open chat (Ctrl or ⌘ + K)">
        <NotDevSprite size={26} animated={false} /> Ask about Rany
      </button>

      <dialog ref={dialog} id="portfolio-chat" className="chat-window"
        aria-label="Portfolio assistant" onCancel={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) setOpen(false) }}>
        <div className="chat-header">
          <div className="chat-header__info">
            <div className="chat-header__sprite-box">
              <NotDevSprite size={32} animated={false} />
            </div>
            <div className="chat-header__meta">
              <span className="chat-header__name">notDev.ai</span>
              <span className="chat-header__status">Portfolio assistant</span>
            </div>
          </div>

          <div className="chat-header__actions">
            <button
              type="button"
              className="chat-header__btn"
              disabled={loading}
              onClick={handleResetChat}
              title="Reset conversation"
              aria-label="Reset conversation"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>

            <button
              type="button"
              className="chat-header__close"
              onClick={() => setOpen(false)}
              aria-label="Close notDev.ai window"
              title="Close (ESC)"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="chat-messages" role="log" aria-label="Conversation">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`chat-msg chat-msg--${msg.role}${msg.error ? ' chat-msg--error' : ''}`}
            >
              <div className="chat-msg__bubble-container">
                <div className="chat-msg__bubble">
                  <div className="chat-msg__text">
                    {msg.role === 'model' ? parseMarkdown(msg.text) : msg.text}
                  </div>

                </div>

                {msg.role === 'model' && msg.id !== 0 && !msg.error && (
                  <div className="chat-msg__meta-row">
                    {msg.source === 'portfolio' && <span>From the portfolio</span>}
                    <button
                      type="button"
                      className="chat-msg__copy-btn"
                      onClick={() => handleCopyMessage(msg.id, msg.text)}
                      title="Copy response"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </svg>
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {messages.length === 1 && messages[0].id === 0 && (
            <div className="chat-prompts">
              {suggestions.map(q => <button key={q} onClick={() => handleSend(q)}>{q}</button>)}
            </div>
          )}
          {loading && <p role="status">Looking that up…</p>}
          <div ref={bottomRef} />
        </div>

        {/* ── Minimalist Input Dock ── */}
        <div className="chat-input-container">
          <div className="chat-input-wrap">
            <input
              ref={inputRef}
              id="chat-input"
              className="chat-input"
              type="text"
              aria-label="Your question"
              placeholder="Ask about Rany’s work…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              maxLength={500}
              autoComplete="off"
            />
            <button
              type="button"
              className="chat-send"
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              aria-label="Send message"
              title="Send (Enter)"
            >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
