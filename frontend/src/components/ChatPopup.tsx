import React, { useState, useEffect, useRef } from 'react'
import styles from '../styles/chat.module.css'

type Message = { role: 'user' | 'assistant' | 'system', content: string }

export default function ChatPopup(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies." }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(()=>{ if(listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight }, [messages, open])

  async function send(msg?: string){
    const text = (msg ?? input).trim()
    if(!text) return
    const userMsg: Message = { role: 'user', content: text }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setTyping(true)
    try{
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: newMessages.map(m => ({ role: m.role, content: m.content })) })
      })
      const data = await res.json()
      const reply = data?.reply || 'Sorry, no reply.'
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    }catch(err){
      setMessages(prev => [...prev, { role: 'assistant', content: 'Network error. Please try again later.' }])
    }finally{ setTyping(false) }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>){
    if(e.key === 'Enter'){
      e.preventDefault(); send()
    }
  }

  return (
    <div>
      <button className={styles.launcher} onClick={() => setOpen(v => !v)}>Ask HR</button>
      {open && (
        <div className={styles.popup}>
          <div className={styles.header}>
            <strong>HR Assistant</strong>
            <button className={styles.close} onClick={() => setOpen(false)}>×</button>
          </div>
          <div className={styles.list} ref={listRef}>
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? styles.userMsg : styles.assistantMsg}>{m.content}</div>
            ))}
            {typing && <div className={styles.typing}>HR assistant is typing...</div>}
          </div>
          <div className={styles.controls}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={onKeyDown} placeholder="Type your question..." />
            <button onClick={() => send()}>Send</button>
          </div>
        </div>
      )}
    </div>
  )
}
