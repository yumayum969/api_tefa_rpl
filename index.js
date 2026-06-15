import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pkg from 'pg'

// Inisialisasi konfigurasi berkas .env rahasia
dotenv.config()

const { Pool } = pkg
const app = express()
const PORT = process.env.PORT || 5000

// Implementasi Middleware Keamanan Ekosistem API kawan
app.use(cors())
app.use(express.json())

// Konfigurasi Koneksi Klien Menuju Basis Data PostgreSQL TeFa RPL
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
})

// Endpoint Utama Tes Kelayakan Server (Root Route)
app.get('/', (req, res) => {
  res.json({
    status: 'Success',
    message: 'Server API TeFa RPL SMKN 1 Surabaya Berjalan Mulus kawan!',
    datetime: new Date()
  })
})

// Endpoint Pengujian Koneksi Integrasi Database PostgreSQL kawan
app.get('/api/test-db', async (req, res) => {
  try {
    // Mengeksekusi query ringan untuk membaca waktu server database
    const result = await pool.query('SELECT NOW() as waktu_database')
    res.json({
      status: 'Connected',
      message: 'Koneksi Node.js ke PostgreSQL db_tefa_rpl Sukses Total kawan!',
      timestamp: result.rows[0].waktu_database
    })
  } catch (error) {
    res.status(500).json({
      status: 'Error',
      message: 'Gagal terhubung ke database kawan, silakan periksa password di berkas .env Anda.',
      error: error.message
    })
  }
})

// Menyalakan Mesin Server API Node.js kawan
app.listen(PORT, () => {
  console.log(`===================================================`)
  console.log(`🚀 SERVER TEFA LIVE DI URL: http://localhost:${PORT}`)
  console.log(`===================================================`)
})