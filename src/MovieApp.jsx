import { useState } from 'react'
import './MovieApp.css'

export const MovieApp = () => {
    const [search, setSearch] = useState('')
    const [movieList, setMovieList] = useState([])

    const URL_BASE = 'https://api.themoviedb.org/3/search/movie'
    const API_KEY = 'YOUR_API_KEY_FROM_themoviedb'

    const handleInputChange = ({ target }) => {
        setSearch(target.value)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        fetchMovies()
    }

    const fetchMovies = async () => {
        try {
            const response = await fetch(`${URL_BASE}?query=${search}&api_key=${API_KEY}&language=es-ES`)
            const data = await response.json()
            setMovieList(data.results)
        } catch (error) {
            console.error('Ha ocurrido un error: ', error);
        }
    }

    return (
        <>
            <div className='container'>
                <h1>Buscador de películas</h1>
                <p>Encuentra la información de cualquier película que se haya estrenado.</p>

                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder='Ingresa una película' value={search} onChange={handleInputChange} />
                    <button >Buscar</button>
                </form>

                {movieList &&
                    <div className='movie-list'>
                        {movieList.map(movie => (
                            <div key={movie.id} className='movie-card'>
                                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                                <h2>{movie.title}</h2>
                                <p>{movie.overview}</p>
                            </div>
                        ))}
                    </div>
                }
            </div>
        </>
    )
}
