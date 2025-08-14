import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'

export default function Cart(){
  const { items, inc, dec, remove, total } = useCart()
  return (
    <div>
      <h2>Shopping Cart</h2>
      {items.length===0 ? (
        <div className="card" style={{padding:'20px'}}>
          <p>Your cart is empty.</p>
          <Link className="btn" to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <div className="card" style={{padding:'12px'}}>
          <table className="table">
            <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
            <tbody>
              {items.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>
                    <div className="qty">
                      <button onClick={()=>dec(p.id)}>-</button>
                      <span>{p.qty}</span>
                      <button onClick={()=>inc(p.id)}>+</button>
                    </div>
                  </td>
                  <td>₹{p.price * p.qty}</td>
                  <td><button onClick={()=>remove(p.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="total"><span>Total</span><span>₹{total}</span></div>
          <div style={{marginTop:16,display:'flex',justifyContent:'flex-end'}}>
            <Link className="btn" to="/checkout">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}