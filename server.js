const express = require('express')
const app = express()
const router = express.Router()
require('dotenv').config()




const PORT = process.env.PORT || 2222
app.listen(PORT, ()=> console.log(`Server is running at ${PORT}`))