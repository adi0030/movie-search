import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './favouritesSlice'
import movieReducer from './movieSlice'

const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    movies: movieReducer
  },
})



export default store
