import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AddBox from './views/AddBox'
import BoxList from './views/BoxList'
import Navbar from './component/Navbar'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/add" replace />} />
          <Route path="/add" element={<AddBox />} />
          <Route path="/list" element={<BoxList />} />
        </Routes>
      </main>
    </div>
  )
}
