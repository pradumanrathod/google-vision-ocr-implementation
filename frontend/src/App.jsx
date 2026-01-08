import React from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import UploadCard from './components/UploadCard'
import ProfileCard from './components/ProfileCard'

function AppContent() {
  const location = useLocation()
  const hideNav = location.pathname === '/'

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <nav className="flex justify-between items-center mb-6">
          {!hideNav && (
            <div className="space-x-3">
              <Link to="/" className="text-sm px-3 py-2 rounded-md bg-white/10 hover:bg-white/20">🏠</Link>
            </div>
          )}
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<UploadCard />} />
            <Route path="/profile-card" element={<ProfileCard />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
