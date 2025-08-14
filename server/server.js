import express from 'express'
import fs from 'fs'
import path from 'path'
import cors from 'cors'
import morgan from 'morgan'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000
const DATA_DIR = path.join(__dirname, 'data')
const IMG_DIR = path.join(__dirname, 'public', 'images')

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))
app.use('/images', express.static(IMG_DIR))

const readJSON = (file) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'))
const writeJSON = (file, data) => fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2))

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {}
  if(!email || !password) return res.status(400).json({ message: 'Email & password required' })
  const name = email.split('@')[0]
  const token = Buffer.from(email).toString('base64')
  const users = readJSON('users.json')
  if(!users.find(u => u.email === email)){
    users.push({ id: uuidv4(), name, email })
    writeJSON('users.json', users)
  }
  res.json({ token, user: { name, email } })
})

function requireAuth(req, res, next){
  const header = req.headers.authorization || ''
  const parts = header.split(' ')
  const token = parts.length === 2 ? parts[1] : null
  if(!token) return res.status(401).json({ message: 'Missing token' })
  try{
    const email = Buffer.from(token, 'base64').toString('utf8')
    req.user = { email }
    next()
  }catch(e){
    return res.status(401).json({ message: 'Invalid token' })
  }
}

app.get('/api/products', (req, res) => {
  const list = readJSON('products.json')
  res.json(list)
})

app.get('/api/orders', requireAuth, (req, res) => {
  const all = readJSON('orders.json')
  const userOrders = all.filter(o => o.customer?.email === req.user.email)
  res.json(userOrders)
})

app.post('/api/orders', requireAuth, (req, res) => {
  const { items, total, customer } = req.body || {}
  if(!Array.isArray(items) || !customer?.name || !customer?.email){
    return res.status(400).json({ message: 'Invalid order payload' })
  }
  const orders = readJSON('orders.json')
  const order = {
    id: 'ORD' + Math.floor(Math.random()*1e8).toString().padStart(8,'0'),
    date: new Date().toISOString(),
    items, total, customer, status: 'Confirmed'
  }
  orders.unshift(order)
  writeJSON('orders.json', orders)
  res.json(order)
})

app.get('/api/health', (req, res) => res.json({ ok: true }))

app.listen(PORT, () => {
  console.log('RJ-Shop server running on http://localhost:'+PORT)
})