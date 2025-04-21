// src/redux/favoritesSlice.js
import { createSlice } from '@reduxjs/toolkit'

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [],
  reducers: {
    addToFavorites: (state, action) => {
      const movie = action.payload
      const exists = state.find((m) => m.imdbID === movie.imdbID)
      if (!exists) {
        state.push(movie)
      }
    },
    removeFromFavorites: (state, action) => {
      return state.filter((movie) => movie.imdbID !== action.payload.imdbID)
    },
  },
})

export const { addToFavorites, removeFromFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
