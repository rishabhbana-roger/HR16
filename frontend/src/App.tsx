import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import ChatPopup from './components/ChatPopup'
import Dashboard from './pages/Dashboard'
import Leave from './pages/Leave'
import Employees from './pages/Employees'
import Policies from './pages/Policies'
import styles from './styles/app.module.css'

export default function App(){
  return (
    <div className={styles.app}>
      <Sidebar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/leave" element={<Leave/>} />
          <Route path="/employees" element={<Employees/>} />
          <Route path="/policies" element={<Policies/>} />
        </Routes>
      </main>
      <ChatPopup />
    </div>
  )
}
