const express = require('express')
const cors = require('cors')
const routes = require('./routes')

const app = express()

app.use(cors())
app.use(express.json())

// Servir la carpeta public (frontend)
app.use(express.static('public'))

// Montar las rutas de la API
app.use('/api', routes)

// Endpoint de prueba rápido
app.get('/api/health', (req, res) => {
  res.json({ ok: true, mensaje: 'API GRUPOJAVAL funcionando' })
})

// Middleware global de manejo de errores (captura los httpError)
app.use((err, req, res, next) => {
  const status = err.status || 500
  const message = err.message || 'Error interno del servidor'
  res.status(status).json({ ok: false, mensaje: message })
})

module.exports = app