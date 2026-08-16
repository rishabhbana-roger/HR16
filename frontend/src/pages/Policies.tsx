import React, { useState } from 'react'
import policies from '../data/policies.json'
import styles from '../styles/policies.module.css'

export default function Policies(){
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className={styles.container}>
      <h2>Policies</h2>
      <div className={styles.accordion}>
        {policies.map((p, i) => (
          <div key={i} className={styles.item}>
            <button className={styles.title} onClick={() => setOpen(open === i ? null : i)}>{p.title}</button>
            {open === i && <div className={styles.body}>{p.text}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
