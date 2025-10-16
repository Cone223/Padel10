import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Buscar from './pages/Buscar'
import CanchaDetalle from './pages/CanchaDetalle'
import Torneos from './pages/Torneos'
import TorneoDetalle from './pages/TorneoDetalle' // NUEVA IMPORTACIÓN
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-light flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/buscar" element={<Buscar />} />
              <Route path="/cancha/:id" element={<CanchaDetalle />} />
              <Route path="/torneos" element={<Torneos />} />
              <Route path="/torneos/:id" element={<TorneoDetalle />} /> {/* NUEVA RUTA */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App