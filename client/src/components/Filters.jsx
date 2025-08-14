import React from 'react'
export default function Filters({ q, setQ, cat, setCat, max, setMax, categories }){
  return (
    <div className="card" style={{padding:'12px'}}>
      <div className="row" style={{alignItems:'center'}}>
        <input className="input" placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
        <select value={cat} onChange={e=>setCat(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="number" className="input" placeholder="Max price" value={max} onChange={e=>setMax(e.target.value)} />
      </div>
    </div>
  )
}