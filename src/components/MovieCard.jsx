// src/components/MovieCard.jsx
import { useDispatch } from 'react-redux'
import { addToFavorites } from '../redux/favouritesSlice'

const MovieCard = ({ movie, isFavorite, onToggleFavorite }) => {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition-all overflow-hidden">
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x445?text=No+Image'}
        alt={movie.Title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4 flex flex-col justify-between">
        <h3 className="text-lg font-semibold">{movie.Title}</h3>
        <p className="text-sm text-gray-600">{movie.Year}</p>
        <button
          className={`mt-2 px-4 py-1 text-sm rounded ${
            isFavorite ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
          } hover:scale-105 transition`}
          onClick={() => onToggleFavorite(movie)}
        >
          {isFavorite ? '❤️ Remove Favorite' : '⭐ Add to Favorites'}
        </button>
      </div>
    </div>
  )
}


export default MovieCard
