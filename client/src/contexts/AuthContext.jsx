import React, { createContext, useContext, useEffect, useState } from 'react'
import { Env } from '../main.jsx'
const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)
export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  useEffect(()=>{
    const u = localStorage.getItem('rj_user')
    const t = localStorage.getItem('rj_token')
    if(u) setUser(JSON.parse(u))
    if(t) setToken(t)
  }, [])
  const login = async (email, password) => {
    const res = await fetch(`${Env.API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    if(!res.ok) return false
    const data = await res.json()
    setUser(data.user); setToken(data.token)
    localStorage.setItem('rj_user', JSON.stringify(data.user))
    localStorage.setItem('rj_token', data.token)
    return true
  }
  const logout = () => { setUser(null); setToken(null); localStorage.removeItem('rj_user'); localStorage.removeItem('rj_token') }
  const authFetch = (url, options={}) => {
    const headers = { ...(options.headers||{}), Authorization: token ? `Bearer ${token}` : undefined }
    return fetch(url, { ...options, headers })
  }
  return <AuthContext.Provider value={{ user, token, login, logout, authFetch }}>{children}</AuthContext.Provider>
}