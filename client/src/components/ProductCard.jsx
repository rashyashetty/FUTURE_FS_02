import React from 'react'
import { useCart } from '../contexts/CartContext.jsx'
import { Env } from '../main.jsx'
import { motion } from 'framer-motion'

export default function ProductCard({ p }) {
  const { add } = useCart()

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
    >
      <motion.img
        src={`${Env.API_URL}/${p.image}`}
        alt={p.name}
        onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400?text=Image' }}
        style={{ borderRadius: "10px" }}
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.3 }}
      />
      <div className="card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: '0 0 6px 0', fontSize: '1.05rem' }}>{p.name}</h3>
          <strong>₹{p.price}</strong>
        </div>
        <div className="muted">{p.category} • ★ {p.rating}</div>
        <div className="section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <motion.button
            className="btn"
            onClick={() => add(p, 1)}
            whileTap={{ scale: 0.9 }}
            whileHover={{ backgroundColor: "#1d4ed8", color: "#fff" }}
            transition={{ duration: 0.2 }}
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
