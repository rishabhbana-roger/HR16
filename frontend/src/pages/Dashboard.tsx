import React from 'react'
import announcements from '../data/announcements.json'
import styles from '../styles/dashboard.module.css'

export default function Dashboard(){
  return (
    <div className={styles.container}>
      <h2>Welcome back</h2>
      <div className={styles.cards}>
        <div className={styles.card}><h3>Leave Balance</h3><p>12 days</p></div>
        <div className={styles.card}><h3>Pending Requests</h3><p>2</p></div>
        <div className={styles.card}><h3>Next Payday</h3><p>2026-08-30</p></div>
      </div>
      <section>
        <h3>Recent Announcements</h3>
        <ul>
          {announcements.map((a, i) => <li key={i}><strong>{a.title}</strong> — {a.date}<div>{a.body}</div></li>)}
        </ul>
      </section>
    </div>
  )
}
