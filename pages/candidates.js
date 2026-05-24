import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import data from '../data/data.json'
import CandidateModal from '../components/CandidateModal'
import Skeleton from '../components/Skeleton'

export default function Candidates(){
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const pageSize = 6

  useEffect(()=>{const t=setTimeout(()=>setLoading(false),700);return ()=>clearTimeout(t)},[])

  const filtered = data.candidates.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.jobTitle.toLowerCase().includes(query.toLowerCase()))
  const totalPages = Math.ceil(filtered.length / pageSize)
  const list = filtered.slice((page-1)*pageSize, page*pageSize)

  return (
    <Layout>
      <h2>Candidates</h2>
      <div className="panel">
        <div className="row between">
          <input placeholder="Search by name or job" value={query} onChange={(e)=>{setQuery(e.target.value); setPage(1)}} />
        </div>
        {loading ? (
          <Skeleton count={6} height={18} />
        ) : (
          <table className="table">
            <thead><tr><th>Name</th><th>Job</th><th>Score</th><th>Status</th></tr></thead>
            <tbody>
              {list.map(c => (
                <tr key={c.id} onClick={()=>setSelected(c)} className="clickable"><td>{c.name}</td><td>{c.jobTitle}</td><td>{c.score}</td><td>{c.status}</td></tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="pagination">
          <button disabled={page===1} onClick={()=>setPage(p=>p-1)}>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}>Next</button>
        </div>
      </div>

      {selected && <CandidateModal candidate={selected} onClose={()=>setSelected(null)} />}
    </Layout>
  )
}
