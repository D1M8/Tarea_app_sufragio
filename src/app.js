const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Sirve los archivos de tu frontend (index.html, css, js)
app.use(express.static(path.join(__dirname, '..', 'public')))

// Ruta de prueba para verificar que el servidor responde
app.get('/api/health', (req, res) => {
  res.json({ ok: true, mensaje: 'API GRUPOJAVAL funcionando' })
})

// Redirección a la página principal
app.get('/', (req, res) => {
  res.redirect('/index.html')
})

module.exports = app