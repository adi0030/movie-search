// src/redux/favoritesSlice.js
import { createSlice } from '@reduxjs/toolkit'

// Load favorites from localStorage when initializing
const loadFavorites = () => {
  try {
    const savedFavorites = localStorage.getItem('favorites')
    return savedFavorites ? JSON.parse(savedFavorites) : []
  } catch (error) {
    console.error('Error loading favorites from localStorage:', error)
    return []
  }
}

// Save favorites to localStorage
const saveFavorites = (favorites) => {
  try {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error)
  }
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: loadFavorites(), // Load initial state from localStorage
  reducers: {
    addToFavorites: (state, action) => {
      const movie = action.payload
      const exists = state.find((m) => m.imdbID === movie.imdbID)
      if (!exists) {
        state.push(movie)
        saveFavorites(state) // Save to localStorage after adding
      }
    },
    removeFromFavorites: (state, action) => {
      const newState = state.filter((movie) => movie.imdbID !== action.payload.imdbID)
      saveFavorites(newState) // Save to localStorage after removing
      return newState
    },
  },
})

export const { addToFavorites, removeFromFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer