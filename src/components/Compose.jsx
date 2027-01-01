import { useState, useEffect, useRef } from 'react'
import Icon from './Icon'
import { EMAIL } from '../data/socials'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Compose({ open, close }) {
  const dialog = useRef(null)
  useEffect(() => {
    if (open) dialog.current.showModal()
    else dialog.current.close()
  }, [open])

  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent

  // Submit the message to the serverless contact API, which validates the
  // email (format + live MX-record lookup) and emails it to Rany via Resend.
  async function handleSend(e) {
    e.preventDefault()
    if (status === 'sending') return

    const fromValue = from.trim()
    const nameValue = name.trim()
    const bodyValue = body.trim()

    if (nameValue && (nameValue.length < 2 || nameValue.length > 50)) {
      setError('Please enter your name (2–50 characters).')
      return
    }
    if (!fromValue) {
      setError('Please enter your email so Rany can reply.')
      return
    }
    if (!EMAIL_PATTERN.test(fromValue)) {
      setError('That email doesn’t look right. Try name@example.com.')
      return
    }
    if (bodyValue.length < 15) {
      setError('Please write a short message (at least 15 characters).')
      return
    }
    setError('')
    setStatus('sending')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'portfolio-contact' },
        body: JSON.stringify({
          name: name.trim(),
          email: fromValue,
          subject: subject.trim(),
          message: body.trim(),
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) {
        setStatus('idle')
        setError(data.error || 'Couldn’t send right now. Please try again.')
        return
      }

      // Success — clear the form and show confirmation
      setStatus('sent')
      setName('')
      setFrom('')
      setSubject('')
      setBody('')
    } catch {
      setStatus('idle')
      setError('Network error. Please check your connection and try again.')
    }
  }

  // Keyboard shortcut: Ctrl/Cmd + Enter sends
  function handleBodyKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleSend(e)
    }
  }


  return (
    <dialog className="composeWindow" ref={dialog} onCancel={close} aria-label="New message">
      <header>New message
        <button type="button" className="icon" onClick={close} aria-label="Close message"><Icon name="close" /></button>
      </header>
      <form onSubmit={handleSend} onChange={() => { if (status === 'sent') setStatus('idle') }} noValidate>
        <div>To <a href={'mailto:' + EMAIL}>{EMAIL}</a></div>
        <fieldset disabled={status === 'sending'}>
          <input placeholder="Your name (optional)" aria-label="Your name" value={name} autoComplete="name" onChange={e => setName(e.target.value)} />
          <input placeholder="Your email" aria-label="Your email" type="email" required value={from} autoComplete="email" onChange={e => setFrom(e.target.value)} />
          <input placeholder="Subject" aria-label="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
          <textarea placeholder="Hi Rany," aria-label="Message" required value={body} onChange={e => setBody(e.target.value)} onKeyDown={handleBodyKeyDown} />
        </fieldset>
        {error && <p role="alert">{error}</p>}
        {status === 'sent' && <p role="status">Message sent. Thanks for getting in touch!</p>}
        <footer>
          <button className="send" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send'}</button>
          <button type="button" className="icon" title="Discard draft" aria-label="Discard draft" disabled={status === 'sending'}
            onClick={() => { setName(''); setFrom(''); setSubject(''); setBody(''); setError(''); setStatus('idle'); close() }}>
            <Icon name="trash" />
          </button>
        </footer>
      </form>
    </dialog>
  )
}
