const getAllMovies = (req,res)=> {
    const movies = [{id: 1, title: '', }]
}

app.get('/api/search',async (req,res)=> {
    const {title} = req.query.title
    const url = `http://www.omdbapi.com/?i=tt3896198&apikey=bab5a8b8`
try {
    const apiResponse = await fetch(url)

    if (apiResponse.status === 400 ) {
        return res.status(400).json({error: `Title ${title} query parameter is required`})
    }
    if (!apiResponse.ok) {
        throw new Error(`External API returned status ${apiResponse.status}`)
    }

}catch (error) {
    console.error('API request failed:', error.message)
}
})

app.get('/api/movies/:id',async (req,res)=> {
    const {id} = req.params.id

})