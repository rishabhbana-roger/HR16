import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from '../styles/sidebar.module.css'

export default function Sidebar(){
  return (
    <aside className={styles.sidebar}>
      <header className={styles.header}>PeopleHub — HR Portal</header>
      <nav>
        <ul>
          <li><NavLink to="/dashboard" className={({isActive}) => isActive ? styles.active : ''}>Dashboard</NavLink></li>
          <li><NavLink to="/leave" className={({isActive}) => isActive ? styles.active : ''}>Leave</NavLink></li>
          <li><NavLink to="/employees" className={({isActive}) => isActive ? styles.active : ''}>Employees</NavLink></li>
          <li><NavLink to="/policies" className={({isActive}) => isActive ? styles.active : ''}>Policies</NavLink></li>
        </ul>
      </nav>
    </aside>
  )
}
