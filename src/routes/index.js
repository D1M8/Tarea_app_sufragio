const router = require('express').Router()

// Rutas App (expandiendo según módulos, sin login)
router.use('/personas', require('./persona.routes'))
router.use('/usuarios', require('./usuario.routes.js'))

module.exports = router