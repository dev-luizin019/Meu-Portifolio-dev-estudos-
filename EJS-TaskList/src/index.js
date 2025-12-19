const express = require('express')
const path = require('node:path')
const router = require('./routes')
const app = express()

// config EJS
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))


// config arquivos estáticos
app.use(express.static('public'))

// configurnado envio de dados de formulário
app.use(express.urlencoded({extended: true}))

// arquivo onde ficam as routas, Router
app.use(router)

// configurações de servidor
const PORT = process.env.PORT || 3000
app.listen(PORT, ()=>{
    console.log(`Servidor rodadno \n url: http://localhost:${PORT}/`)
})