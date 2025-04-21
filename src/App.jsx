// src/App.jsx

import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Favorites from './pages/Favorites'

// App.jsx
function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <nav className="bg-white shadow-md p-4 flex justify-between">
        <h1 className="text-2xl font-bold text-blue-600">🎬 MovieFinder</h1>
        <div className="flex gap-4">
          <Link to="/" className="hover:text-blue-500">Home</Link>
          <Link to="/favorites" className="hover:text-blue-500">Favorites</Link>
        </div>
      </nav>
      <main className="p-4 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  )
}


export default App 
