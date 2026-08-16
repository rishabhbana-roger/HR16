import React, { useState } from 'react'
import leaveData from '../data/leave.json'
import styles from '../styles/leave.module.css'

export default function Leave(){
  const [requests, setRequests] = useState(leaveData)
  const [form, setForm] = useState({ type: 'Vacation', from: '', to: '', reason: '' })

  function submit(e: React.FormEvent){
    e.preventDefault()
    setRequests(prev => [...prev, { id: prev.length+1, ...form, status: 'Pending' }])
    setForm({ type: 'Vacation', from: '', to: '', reason: '' })
  }

  return (
    <div className={styles.container}>
      <h2>Leave Requests</h2>
      <table className={styles.table}>
        <thead><tr><th>ID</th><th>Type</th><th>From</th><th>To</th><th>Status</th></tr></thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}><td>{r.id}</td><td>{r.type}</td><td>{r.from}</td><td>{r.to}</td><td>{r.status}</td></tr>
          ))}
        </tbody>
      </table>

      <h3>Request Leave</h3>
      <form onSubmit={submit} className={styles.form}>
        <label>Type<select value={form.type} onChange={e=>setForm({...form, type: e.target.value})}><option>Vacation</option><option>Sick</option></select></label>
        <label>From<input value={form.from} onChange={e=>setForm({...form, from: e.target.value})} type="date"/></label>
        <label>To<input value={form.to} onChange={e=>setForm({...form, to: e.target.value})} type="date"/></label>
        <label>Reason<textarea value={form.reason} onChange={e=>setForm({...form, reason: e.target.value})}></textarea></label>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}
