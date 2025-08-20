const axios = require('axios')


const handleMovieSearches =  async (req,res)=> {
    const title = req.query.title
    const url  = `http://www.omdbapi.com/?s=${title}&apikey=${process.env.OMDB_API_KEY}`
try {
    const apiResponse = await axios.get(url)
    res.json(apiResponse.data)

    if (!title === 400 ) {
        return res.status(400).json({error: `Title ${title} query parameter is required`})
    }

}catch (error) {
    console.error('API failed:', error.response.status, error.response.data )
    res.status(error.response.status).json({message: 'Error fetching data.'})
}
}

const detailsForMovies = async (req,res)=> {
    const id = req.params.id
    const url = `http://www.omdbapi.com/?i=${id}&apikey=${process.env.OMDB_API_KEY}`;
    try{
        const apiResponse = await axios.get(url)
    res.json(apiResponse.data)
    }catch (error){
        console.error('API failed:', error.response.status, error.response.data )
    res.status(error.response.status).json({message: 'Error fetching movie details.'})
    }

}
module.exports = {
    handleMovieSearches,
    detailsForMovies,
}