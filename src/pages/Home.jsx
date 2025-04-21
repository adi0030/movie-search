import React, { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import MovieCard from '../components/MovieCard'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMovies } from '../redux/movieSlice'
import { addToFavorites, removeFromFavorites } from '../redux/favouritesSlice'

const Home = () => {
  const dispatch = useDispatch()
  const { list, status } = useSelector((state) => state.movies)
  const favorites = useSelector((state) => state.favorites)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (searchTerm) dispatch(fetchMovies(searchTerm))

  }, [searchTerm, dispatch])

  const handleToggleFavorite = (movie) => {
    const isAlreadyFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID)
    if (isAlreadyFavorite) {
      dispatch(removeFromFavorites(movie))
    } else {
      dispatch(addToFavorites(movie))
    }
  }

  return (
    <div className="p-4">
    <SearchBar onSearch={setSearchTerm} />
  
    {status === 'loading' ? (
      <p>Loading...</p>
    ) : !Array.isArray(list) || list.length === 0 ? (
      <p className="text-center text-gray-500 mt-6">No movies found.</p>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {list.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isFavorite={favorites.some((fav) => fav.imdbID === movie.imdbID)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>
    )}
  </div>
  

  )
}

export default Home
