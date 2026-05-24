import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header(){
  const [dark, setDark] = useState(false)

  useEffect(()=>{
    if(dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  },[dark])

  return (
    <header className="header">
      <div className="left">
        <div className="brand">ATS Dashboard</div>
        <nav className="nav">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/jobs">Jobs</Link>
          <Link href="/candidates">Candidates</Link>
        </nav>
      </div>

      <div className="actions">
        <label className="switch">
          <input type="checkbox" checked={dark} onChange={(e)=>setDark(e.target.checked)} />
          <span>Dark</span>
        </label>
      </div>
    </header>
  )
}
