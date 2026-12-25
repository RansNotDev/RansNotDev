import { evaluateGuardrails } from '../data/guardrails.js'
import { portfolioAnswer } from '../data/portfolioKnowledge.js'

const MAX_MESSAGE_LENGTH = 500
const MAX_HISTORY_ITEMS = 8

function cleanHistory(history) {
  return history.slice(-MAX_HISTORY_ITEMS).map(item => ({
    role: item.role === 'model' ? 'assistant' : 'user',
    content: String(item.text || '').slice(0, 1000),
  }))
}

export async function sendMessage(history, userMessage) {
  const message = String(userMessage || '').trim()
  if (!message) throw new Error('Please enter a question.')
  if (message.length > MAX_MESSAGE_LENGTH) throw new Error(`Please keep questions under ${MAX_MESSAGE_LENGTH} characters.`)

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 14000)

  try {
    const payload = { message, history: cleanHistory(history) }
    while (new TextEncoder().encode(JSON.stringify(payload)).length > 8000 && payload.history.length) {
      payload.history.splice(0, 2)
    }
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'portfolio-chat' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    const data = await response.json().catch(() => ({}))
    if (response.ok && typeof data.text === 'string' && data.text.trim()) return data
    if (response.status >= 400 && response.status < 500 && response.status !== 404) {
      throw new Error(data.error || 'Unable to send your question.')
    }
  } catch (error) {
    if (error.name !== 'AbortError' && !(error instanceof TypeError)) throw error
  } finally {
    clearTimeout(timeout)
  }
  const gate = evaluateGuardrails(message, cleanHistory(history))
  return { text: gate.reply || portfolioAnswer(message), source: 'portfolio' }
}
