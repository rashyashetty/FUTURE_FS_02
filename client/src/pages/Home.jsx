import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Env } from '../main.jsx'
import { useSearch } from '../contexts/SearchContext.jsx'
import { motion } from 'framer-motion'

export default function Home(){
  const [list, setList] = useState([])
  const { term } = useSearch()

  useEffect(()=>{ 
    fetch(`${Env.API_URL}/api/products`)
      .then(r=>r.json())
      .then(setList) 
  },[])

  const cats = Array.from(new Set(list.map(p=>p.category)))
  const filtered = useMemo(()=> 
    list.filter(p=> p.name.toLowerCase().includes(term.toLowerCase())), 
    [list, term]
  )
  const featured = filtered.slice(0,6)

  return (
    <div>
      {/* Shop by Category */}
      <section className="section">
        <h2>Shop by Category</h2>
        <div className="row">
          {cats.map((c, index) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <Link 
                to={`/products?category=${encodeURIComponent(c)}`} 
                className="card cat-tile" 
                style={{ width:260 }}
              >
                <h3 style={{margin:0}}>{c}</h3>
                <p className="muted">Explore {c}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <h2>Featured</h2>
        <div className="grid">
          {featured.map((p, index) => (
            <motion.div
              key={p.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="card"
            >
              <img 
                src={`${Env.API_URL}/${p.image}`} 
                alt={p.name} 
                onError={(e)=>{ e.currentTarget.src = 'https://via.placeholder.com/400?text=Image'; }}
              />
              <div className="card-body">
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <h3 style={{margin:'0 0 6px 0',fontSize:'1.05rem'}}>{p.name}</h3>
                  <strong>₹{p.price}</strong>
                </div>
                <div className="muted">{p.category} • ★ {p.rating}</div>
              </div>
            </motion.div>
          ))}
          {featured.length===0 && <div className="muted">No products match your search.</div>}
        </div>
      </section>
    </div>
  )
}
