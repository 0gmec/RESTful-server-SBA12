const express = require('express')
const router = express.Router()
const movieController = require('../controllers/movieControllers')

router.get('/',(req,res)=> {
    res.send('Get all movies')
})

router.get('/search', movieController.handleMovieSearches)
router.get('/:id', movieController.detailsForMovies)

module.exports = router