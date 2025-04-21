// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit'
import movieReducer from './movieSlice'
import favoritesReducer from './favouritesSlice'

export const store = configureStore({
  reducer: {
    movies: movieReducer,
    favorites: favoritesReducer,
  },
})
