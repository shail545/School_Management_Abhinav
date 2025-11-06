import { useState } from 'react'
import { api } from '../services/api'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const res = await api.post('/api/auth/login', { email, password })
    localStorage.setItem('token', res.token)
    alert('Logged in!')
  }
  return (
    <section className="max-w-md mx-auto bg-white p-6 rounded-xl shadow space-y-3">
      <h1 className="text-xl font-bold">Login</h1>
      <form onSubmit={submit} className="grid gap-3">
        <input className="border rounded p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
        <input className="border rounded p-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/>
        <button className="bg-blue-600 text-white rounded p-2">Login</button>
      </form>
    </section>
  )
}
