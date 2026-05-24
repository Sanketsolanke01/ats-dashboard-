export default function CandidateModal({ candidate, onClose }){
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <h3>{candidate.name}</h3>
        <p><strong>Job:</strong> {candidate.jobTitle}</p>
        <p><strong>Score:</strong> {candidate.score}</p>
        <p><strong>Status:</strong> {candidate.status}</p>
        <p><strong>Notes:</strong> {candidate.notes}</p>
      </div>
    </div>
  )
}
