import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function Checkout(){
  const { items, total, clear } = useCart()
  const { user, authFetch } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', address:'', city:'', zip:'', card:'' })
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const validate = () => {
    const e = {}
    if(!form.name) e.name = 'Name is required'
    if(!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Valid email required'
    if(!form.address) e.address = 'Address is required'
    if(!form.city) e.city = 'City is required'
    if(!form.zip || form.zip.length < 5) e.zip = 'ZIP must be at least 5 characters'
    if(!form.card || form.card.replace(/\s/g,'').length < 12) e.card = 'Card number must be at least 12 digits'
    setErrors(e); return Object.keys(e).length===0
  }

  const placeOrder = async (e) => {
    e.preventDefault()
    if(!validate()) return
    const res = await authFetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items, total,
        customer: { name: form.name, email: form.email, address: form.address, city: form.city, zip: form.zip }
      })
    })
    if(!res.ok){ alert('Login required: please login before placing order'); return }
    await res.json()
    clear(); navigate('/orders')
  }

  if(items.length===0) return <div className="card" style={{padding:'20px'}}>No items in cart.</div>

  return (
    <div>
      <h2>Checkout</h2>
      <form className="card" style={{padding:'16px'}} onSubmit={placeOrder} noValidate>
        <div className="row">
          <div style={{flex:1}}>
            <label>Name</label>
            <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
            {errors.name && <div className="muted">{errors.name}</div>}
          </div>
          <div style={{flex:1}}>
            <label>Email</label>
            <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
            {errors.email && <div className="muted">{errors.email}</div>}
          </div>
        </div>
        <div className="row">
          <div style={{flex:2}}>
            <label>Address</label>
            <input className="input" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
            {errors.address && <div className="muted">{errors.address}</div>}
          </div>
          <div style={{flex:1}}>
            <label>City</label>
            <input className="input" value={form.city} onChange={e=>setForm({...form, city:e.target.value})} />
            {errors.city && <div className="muted">{errors.city}</div>}
          </div>
          <div style={{flex:1}}>
            <label>ZIP</label>
            <input className="input" value={form.zip} onChange={e=>setForm({...form, zip:e.target.value})} />
            {errors.zip && <div className="muted">{errors.zip}</div>}
          </div>
        </div>
        <div className="row">
          <div style={{flex:1}}>
            <label>Card Number (demo)</label>
            <input className="input" value={form.card} onChange={e=>setForm({...form, card:e.target.value})} />
            {errors.card && <div className="muted">{errors.card}</div>}
          </div>
        </div>
        <div className="total"><span>Grand Total</span><span>₹{total}</span></div>
        <div style={{display:'flex',justifyContent:'flex-end',marginTop:12}}>
          <button className="btn" type="submit">Place Order</button>
        </div>
      </form>
    </div>
  )
}