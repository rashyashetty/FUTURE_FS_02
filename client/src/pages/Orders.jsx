import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Env } from '../main.jsx'
export default function Orders(){
  const { authFetch } = useAuth()
  const [orders, setOrders] = useState([])
  useEffect(()=>{
    authFetch(`${Env.API_URL}/api/orders`).then(r=>{ if(!r.ok) return []; return r.json() }).then(setOrders)
  }, [])
  if(orders.length===0) return <div className="card" style={{padding:'20px'}}>No orders yet.</div>
  return (
    <div>
      <h2>Order History</h2>
      {orders.map(o => (
        <div className="card" key={o.id} style={{padding:'12px', marginBottom:12}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <strong>{o.id}</strong>
            <span className="muted">{new Date(o.date).toLocaleString()}</span>
          </div>
          <div className="muted">Status: {o.status}</div>
          <table className="table" style={{marginTop:8}}>
            <thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead>
            <tbody>
              {o.items.map(i => (<tr key={i.id}><td>{i.name}</td><td>{i.qty}</td><td>₹{i.price * i.qty}</td></tr>))}
            </tbody>
          </table>
          <div className="total"><span>Total</span><span>₹{o.total}</span></div>
        </div>
      ))}
    </div>
  )
}