'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, BriefcaseBusiness, RotateCcw, Sparkles, X } from 'lucide-react'

const examples = [
  ['How has Wijith used Azure?', 'At Entura, Wijith works on telemetry pipelines using Azure Data Factory and Azure SQL. He also builds parameter-driven Power BI reports so engineers can review readings across monitoring locations.'],
  ['What has he done in the field?', 'Wijith has worked with data loggers, cameras and cabling at tailings dams. That hands-on experience helps him investigate gaps in monitoring data across equipment, communications and software.'],
  ['What’s his AI background?', 'Wijith taught neural networks and machine learning to undergraduate and postgraduate students at Flinders University. For a practical example, this portfolio uses an OpenAI language model to compare role requirements with evidence from his profile.'],
  ['How does marketing help him consult?', 'Wijith ran his own business and managed a Facebook community. Social media marketing taught him to consider who needs the information and how they respond to it. In consulting, he uses that approach to decide which trends an engineer should see first.'],
  ['What about GIS and cybersecurity?', 'Wijith studied ArcGIS and cybersecurity during his Master of Data Science at Flinders University. His engineering work includes spatial and environmental data. Ask him directly about specific survey workflows or security responsibilities.']
]

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [compare, setCompare] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const input = useRef(null)
  const log = useRef(null)

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight
  }, [messages, busy, error])

  function reset() {
    setMessages([])
    setDraft('')
    setCompare(false)
    setError('')
    input.current.focus()
  }

  async function send(event) {
    event.preventDefault()
    const question = draft.trim()
    if (!question || busy) return
    const next = [...messages, { role: 'user', content: question }]
    setMessages(next)
    setBusy(true)
    setError('')
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 30000)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-7), compare }),
        signal: controller.signal
      })
      if (!response.ok) throw new Error()
      const reply = await response.json()
      if (!reply.content?.trim()) throw new Error()
      setMessages([...next, { role: 'assistant', content: reply.content }])
      setDraft('')
      setCompare(false)
    } catch {
      setMessages(messages)
      setError('The AI assistant couldn’t reply. Try again or use the résumé and contact links above.')
    } finally {
      clearTimeout(timer)
      setBusy(false)
      input.current.focus()
    }
  }

  return (
    <div className="flex h-full flex-col text-sm leading-relaxed">
      <header className="flex items-center gap-3 px-5 pt-4">
        <Sparkles className="text-violet-700 dark:text-violet-300" size={21} />
        <h2 className="flex-1 font-semibold" id="profile-chat-title">Wijith’s AI profile guide</h2>
        <button type="button" disabled={busy} aria-label="Clear conversation" title="Clear conversation" onClick={reset} className="p-2 disabled:opacity-40"><RotateCcw size={16} /></button>
        <button type="button" aria-label="Close chat" onClick={onClose} className="p-2"><X size={19} /></button>
      </header>
      <nav aria-label="Portfolio shortcuts" className="flex flex-wrap gap-4 border-b border-zinc-500/20 px-5 py-3 text-xs font-medium">
        {[['Résumé', '/resume'], ['Case studies', '/#impact'], ['Tools', '/#tools'], ['Contact', '/#contact']].map(([label, href]) =>
          <a key={label} href={href} onClick={onClose} className="flex items-center gap-1 hover:underline">{label}<ArrowUpRight size={13} /></a>
        )}
      </nav>
      <div ref={log} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
        {!messages.length && <>
          <h3 className="font-Ovo text-2xl leading-tight">What does your team need?</h3>
          <p>Explore Wijith’s experience or compare a role with examples from his work and studies.</p>
          <button type="button" aria-pressed={compare} onClick={() => { setCompare(!compare); setError(''); input.current.focus() }}
            className="flex w-full items-center gap-2 rounded-xl bg-violet-50 p-3 text-left font-medium text-violet-900 hover:bg-violet-100 dark:bg-violet-400/20 dark:text-violet-200">
            <BriefcaseBusiness size={17} />{compare ? 'Switch to a general question' : 'Compare role requirements'}
          </button>
          {compare ? <p>Paste the key requirements below. You’ll get examples of relevant work, related coursework and questions to follow up on.</p> :
            <div className="space-y-1">{examples.map(([question, answer]) =>
              <button type="button" key={question} className="flex w-full items-center justify-between rounded-xl border border-zinc-500/25 px-3 py-2 text-left hover:border-violet-500"
                onClick={() => {
                  setError('')
                  setMessages([{ role: 'user', content: question }, { role: 'assistant', content: answer }])
                  input.current.focus()
                }}>{question}<ArrowUpRight size={15} /></button>
            )}</div>}
        </>}
        <div role="log" aria-label="Conversation" className="space-y-4">
          {messages.map(({ role, content }, i) =>
            <p key={i} className={'whitespace-pre-wrap [overflow-wrap:anywhere] ' + (role === 'user' ? 'ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-zinc-100 px-4 py-3 dark:bg-white/10' : '')}>
              <span className="sr-only">{role === 'user' ? 'You' : 'Guide'} — </span>{content}
            </p>
          )}
          {busy && <p role="status">Reviewing the profile…</p>}
        </div>
        {error && <p role="alert" className="text-rose-700 dark:text-rose-300">{error}</p>}
      </div>
      <form onSubmit={send} className="px-4 pb-4 pt-2">
        <div className="flex items-end gap-2 rounded-2xl border border-zinc-500/30 p-2 focus-within:border-violet-500">
          <textarea ref={input} value={busy ? '' : draft} readOnly={busy} maxLength={5000}
            rows={compare && !busy ? 4 : 2} aria-label={compare ? 'Role requirements' : 'Question about Wijith'}
            placeholder={compare ? 'Paste public role requirements…' : 'Ask about skills or experience…'}
            className="min-w-0 flex-1 resize-none bg-transparent p-1 text-base leading-5 outline-none"
            onChange={event => setDraft(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && !compare) {
                event.preventDefault()
                event.currentTarget.form.requestSubmit()
              }
            }} />
          <button disabled={!draft.trim() || busy} aria-label="Send message" className="rounded-full bg-violet-700 p-2.5 text-white disabled:opacity-40"><ArrowUp size={18} /></button>
        </div>
        <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300">Messages go to OpenAI. Omit private details. Confirm important information with Wijith.</p>
      </form>
    </div>
  )
}
