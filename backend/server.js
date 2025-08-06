import http from 'http'
import app from './app.js'
import connectDB from './config/db.js'
import dotenv from 'dotenv'

dotenv.config()
connectDB()

const PORT = process.env.PORT || 5000
http.createServer(app).listen(PORT, ()=>console.log(`✅ Server running on http://localhost:${PORT}`))
