import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import Card from '../components/Card'
import Skeleton from '../components/Skeleton'
import data from '../data/data.json'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  useEffect(()=>{const t=setTimeout(()=>setLoading(false),700);return ()=>clearTimeout(t)},[])

  const totalJobs = data.jobs.length
  const totalCandidates = data.candidates.length
  const avgScore = Math.round(data.candidates.reduce((s,c)=>s+c.score,0)/data.candidates.length)

  // prepare per-job average scores
  const jobAverages = data.jobs.map(j=>{
    const list = data.candidates.filter(c=>c.jobTitle===j.title)
    const avg = list.length ? Math.round(list.reduce((s,c)=>s+c.score,0)/list.length) : 0
    return { title: j.title, avg }
  })

  return (
    <Layout>
      <h2>Dashboard</h2>
      <div className="grid">
        <Card title="Jobs" value={totalJobs} />
        <Card title="Candidates" value={totalCandidates} />
        <Card title="Avg Score" value={`${avgScore}%`} />
      </div>

      <section className="panel">
        <h3>Average Score by Job</h3>
        {loading ? (
          <Skeleton count={4} height={20} />
        ) : (
          <svg width="100%" height={jobAverages.length*48} viewBox={`0 0 800 ${jobAverages.length*48}`} preserveAspectRatio="xMidYMid meet">
            {jobAverages.map((j,i)=>{
              const max = 100
              const labelWidth = 180 // reserve space for long job titles
              const barMaxWidth = 520 // area for bars
              const w = (j.avg / max) * barMaxWidth
              const yOffset = i * 48
              return (
                <g key={j.title} transform={`translate(0, ${yOffset + 24})`} className="fade-in">
                  <text x={12} y={0} fontSize="13" fill="var(--muted)" dominantBaseline="middle">{j.title}</text>
                  <rect x={labelWidth} y={-8} width={w} height={18} fill="var(--primary)" rx={6} />
                  <text x={labelWidth + w + 8} y={4} fontSize="12" fill="var(--text)" dominantBaseline="middle">{j.avg}%</text>
                </g>
              )
            })}
          </svg>
        )}
      </section>

      <section className="panel">
        <h3>Recent Candidates</h3>
        {loading ? (
          <Skeleton count={6} height={18} />
        ) : (
          <table className="table">
            <thead><tr><th>Name</th><th>Job</th><th>Score</th><th>Status</th></tr></thead>
            <tbody>
              {data.candidates.slice(0,6).map(c=> (
                <tr key={c.id}><td>{c.name}</td><td>{c.jobTitle}</td><td>{c.score}</td><td>{c.status}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </Layout>
  )
}
