import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import './styles/theme.css'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Login from './pages/Login.jsx'
import Orders from './pages/Orders.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx'
import { SearchProvider, useSearch } from './contexts/SearchContext.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
export const Env = { API_URL }

function Nav(){
  const { user, logout } = useAuth()
  const { term, setTerm } = useSearch()
  const navigate = useNavigate()

  const submit = (e) => { e.preventDefault(); navigate('/products') }

  return (
    <nav className="nav">
      <div className="nav-inner container">
        <div className="nav-left">
          <NavLink to="/" className="brand">RJ-<strong>Shop</strong></NavLink>
          <NavLink to="/" className={({isActive}) => isActive ? 'active' : undefined}>Home</NavLink>
        </div>
        <div className="nav-center">Welcome to RJ-Shop</div>
        <div className="nav-right">
          <form className="search" onSubmit={submit}>
            <input placeholder="Search products..." value={term} onChange={e=>setTerm(e.target.value)} />
            <button type="submit" className="btn">Search</button>
          </form>
          <NavLink to="/cart" className={({isActive}) => isActive ? 'active' : undefined}>Cart</NavLink>
          <NavLink to="/orders" className={({isActive}) => isActive ? 'active' : undefined}>Orders</NavLink>
          {user ? <button onClick={logout}>Logout</button> : <NavLink to="/login" className={({isActive}) => isActive ? 'active' : undefined}>Login</NavLink>}
        </div>
      </div>
    </nav>
  )
}

function App(){
  return (
    <AuthProvider>
      <CartProvider>
        <SearchProvider>
          <BrowserRouter>
            <Nav/>
            <div className="container">
              <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/products" element={<Products/>} />
                <Route path="/cart" element={<Cart/>} />
                <Route path="/checkout" element={<Checkout/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/orders" element={<Orders/>} />
              </Routes>
            </div>
            <footer className="footer">© {new Date().getFullYear()} RJ-Shop</footer>
          </BrowserRouter>
        </SearchProvider>
      </CartProvider>
    </AuthProvider>
  )
}

createRoot(document.getElementById('root')).render(<App/>)