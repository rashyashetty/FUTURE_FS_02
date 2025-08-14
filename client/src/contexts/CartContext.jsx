import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)
export function CartProvider({ children }){
  const [items, setItems] = useState([])
  useEffect(()=>{ const s = localStorage.getItem('rj_cart'); if(s) setItems(JSON.parse(s)) }, [])
  useEffect(()=>{ localStorage.setItem('rj_cart', JSON.stringify(items)) }, [items])
  const add = (product, qty=1) => setItems(prev => {
    const idx = prev.findIndex(p => p.id===product.id)
    if(idx>=0){ const copy=[...prev]; copy[idx]={...copy[idx], qty:copy[idx].qty+qty}; return copy }
    return [...prev, {...product, qty}]
  })
  const inc = id => setItems(prev => prev.map(p=>p.id===id?{...p, qty:p.qty+1}:p))
  const dec = id => setItems(prev => prev.map(p=>p.id===id?{...p, qty:Math.max(1,p.qty-1)}:p))
  const remove = id => setItems(prev => prev.filter(p=>p.id!==id))
  const clear = () => setItems([])
  const total = useMemo(()=> items.reduce((s,p)=> s+p.price*p.qty, 0), [items])
  const count = useMemo(()=> items.reduce((s,p)=> s+p.qty, 0), [items])
  return <CartContext.Provider value={{ items, add, inc, dec, remove, clear, total, count }}>{children}</CartContext.Provider>
}