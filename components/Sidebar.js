import Link from 'next/link'

export default function Sidebar(){
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li><Link href="/dashboard">Dashboard</Link></li>
          <li><Link href="/jobs">Jobs</Link></li>
          <li><Link href="/candidates">Candidates</Link></li>
        </ul>
      </nav>
    </aside>
  )
}
