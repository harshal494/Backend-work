require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/instagram', (req, res) => {
    res.send('iharshal494dotcom')
})

app.get('/facebook', (req, res) => {
    res.send('<h1>Harshal khade</h1>')
})

app.get('/login', (req, res) => {
    res.send('Login first for ferther enquiry!!!')
})

app.get('/api', (req, res) => {
    res.send('Api is not generated yet !!!')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})


