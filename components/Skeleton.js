export default function Skeleton({ height = 16, count = 1 }){
  return (
    <div style={{display:'grid',gap:8}}>
      {Array.from({length:count}).map((_,i)=> (
        <div key={i} className="skeleton" style={{height}} />
      ))}
    </div>
  )
}
