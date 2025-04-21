// src/features/movies/movieSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_KEY = '46400f0c'

export const fetchMovies = createAsyncThunk('movies/fetchMovies', async (search) => {
  const res = await axios.get(`https://www.omdbapi.com/?apikey=${'46400f0c'}&s=${search}`)
  return res.data.Search
})

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    list: [],
    status: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = 'success'
        state.list = action.payload
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.status = 'failed'
      })
  },
})

export default movieSlice.reducer
