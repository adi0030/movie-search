import React from 'react'
import { useSelector } from 'react-redux'
import MovieCard from '../components/MovieCard'
import { useEffect } from 'react'

const Favorites = () => {
  const favorites = useSelector((state) => state.favorites)

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error('Could not save favorites to localStorage:', e);
    }
  }, [favorites]); 


  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Your Favorite Movies</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {favorites.length === 0 ? (
          <p>No favorites added yet.</p>
        ) : (
          favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))
        )}
      </div>
    </div>
  )
}

export default Favorites
