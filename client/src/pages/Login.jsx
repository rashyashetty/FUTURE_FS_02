import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
export default function Login(){
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    if(!email || !password){ setErr('Enter email & password'); return }
    const ok = await login(email, password)
    if(!ok){ setErr('Login failed'); return }
    navigate('/')
  }
  return (
    <div className="authbox">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div className="section"><label>Email</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div className="section"><label>Password</label><input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        {err && <div className="muted">{err}</div>}
        <button className="btn" type="submit">Login</button>
      </form>
      <p className="muted" style={{marginTop:12}}>Demo login accepts any credentials.</p>
    </div>
  )
}