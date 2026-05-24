export default function Card({ title, value }){
  return (
    <div className="card small fade-in">
      <h4>{title}</h4>
      <div className="value">{value}</div>
    </div>
  )
}
