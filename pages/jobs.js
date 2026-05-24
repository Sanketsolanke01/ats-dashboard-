import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import Skeleton from '../components/Skeleton'
import data from '../data/data.json'

export default function Jobs(){
  const [loading, setLoading] = useState(true)
  useEffect(()=>{const t=setTimeout(()=>setLoading(false),600);return ()=>clearTimeout(t)},[])

  return (
    <Layout>
      <h2>Jobs</h2>
      <div className="panel">
        {loading ? (
          <Skeleton count={3} height={20} />
        ) : (
          <table className="table">
            <thead><tr><th>Title</th><th>Location</th><th>Openings</th></tr></thead>
            <tbody>
              {data.jobs.map(j=> (
                <tr key={j.id}><td>{j.title}</td><td>{j.location}</td><td>{j.openings}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  )
}
