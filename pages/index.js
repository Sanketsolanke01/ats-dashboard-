import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    // Dummy auth — just navigate
    router.push('/dashboard')
  }

  return (
    <div className="container center">
      <form className="card login" onSubmit={handleSubmit}>
        <h1>ATS Dashboard</h1>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
        <button className="primary" type="submit">Login</button>
      </form>
    </div>
  )
}
