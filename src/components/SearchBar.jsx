// src/components/SearchBar.jsx
import React, { useRef } from 'react'

const SearchBar = ({ onSearch }) => {
  const timeoutRef = useRef(null)

  const handleChange = (e) => {
    const query = e.target.value

    // Clear previous timeout
    clearTimeout(timeoutRef.current)

    // Set new debounce timeout
    timeoutRef.current = setTimeout(() => {
      onSearch(query)
    }, 500)
  }

  return (
    <input
  type="text"
  placeholder="Search movies..."
  onChange={handleChange}
  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
/>

  )
}

export default SearchBar
