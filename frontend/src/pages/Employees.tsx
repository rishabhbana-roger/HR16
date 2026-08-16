import React, { useState } from 'react'
import employeesData from '../data/employees.json'
import styles from '../styles/employees.module.css'

export default function Employees(){
  const [query, setQuery] = useState('')
  const results = employeesData.filter(e => {
    const q = query.toLowerCase();
    return !q || e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) || e.department.toLowerCase().includes(q) || e.email.toLowerCase().includes(q)
  })

  return (
    <div className={styles.container}>
      <h2>Employees</h2>
      <input placeholder="Search by name, role, dept, email" value={query} onChange={e=>setQuery(e.target.value)} className={styles.search} />
      <table className={styles.table}>
        <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Email</th></tr></thead>
        <tbody>
          {results.map((r,i) => (
            <tr key={i}><td>{r.name}</td><td>{r.role}</td><td>{r.department}</td><td>{r.email}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
