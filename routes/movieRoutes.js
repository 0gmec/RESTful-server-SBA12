const express = require('express')
const router = express.Router()
const movieController = require('../controllers/movieControllers')

router.get('/',(req,res)=> {
    res.send('Get all movies')
})

router.get('/search',(req,res)=> {
    res.send('Success')
})

router.get('/movies/:id',(req,res)=> {
    res.send('Fetcheed movie details')
})

module.exports = router