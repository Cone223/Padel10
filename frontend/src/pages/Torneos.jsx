import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { tournamentsApi } from '../api/tournamentsApi'
import TournamentCard from '../components/TournamentCard'

const Torneos = () => {
  const { user, isAuthenticated } = useAuth()
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    category: '',
    city: '',
    status: 'upcoming'
  })

  useEffect(() => {
    loadTournaments()
  }, [filters])

  const loadTournaments = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await tournamentsApi.getAll(filters)
      setTournaments(response.data.data.tournaments)
    } catch (error) {
      console.error('Error cargando torneos:', error)
      setError('Error al cargar los torneos. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (tournamentId) => {
    if (!isAuthenticated) {
      // Redirigir a login si no está autenticado
      window.location.href = '/login'
      return
    }

    try {
      // Por ahora inscripción simple, luego podemos agregar modal para datos del compañero
      await tournamentsApi.register(tournamentId)
      // Recargar torneos para actualizar estado
      loadTournaments()
      // Aquí podrías mostrar un toast de éxito
      alert('¡Inscripción exitosa!')
    } catch (error) {
      console.error('Error inscribiéndose:', error)
      alert(error.response?.data?.message || 'Error al inscribirse')
    }
  }

  const handleUnregister = async (tournamentId) => {
    if (!confirm('¿Estás seguro de que quieres cancelar tu inscripción?')) {
      return
    }

    try {
      await tournamentsApi.unregister(tournamentId)
      loadTournaments()
      alert('Inscripción cancelada correctamente')
    } catch (error) {
      console.error('Error cancelando inscripción:', error)
      alert(error.response?.data?.message || 'Error al cancelar inscripción')
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const clearFilters = () => {
    setFilters({
      category: '',
      city: '',
      status: 'upcoming'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando torneos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Torneos de Pádel
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Participa en competencias y demuestra tu nivel
          </p>
          
          {/* CTA para crear torneo si es admin/owner */}
          {(user?.role === 'admin' || user?.role === 'owner') && (
            <Link
              to="/dashboard?tab=tournaments"
              className="inline-flex items-center btn-primary text-lg px-6 py-3"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Crear Nuevo Torneo
            </Link>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 max-w-2xl mx-auto">
            <div className="flex justify-between items-center">
              <span>{error}</span>
              <button
                onClick={loadTournaments}
                className="text-red-600 hover:text-red-800 font-medium"
              >
                Reintentar
              </button>
            </div>
          </div>
        )}

        {/* Filtros Mejorados */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap gap-4">
              {/* Filtro por Estado */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="input-field w-full lg:w-auto"
                >
                  <option value="upcoming">Próximos</option>
                  <option value="past">Pasados</option>
                  <option value="">Todos</option>
                </select>
              </div>

              {/* Filtro por Categoría */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="input-field w-full lg:w-auto"
                >
                  <option value="">Todas</option>
                  <option value="principiante">Principiantes</option>
                  <option value="intermedio">Intermedios</option>
                  <option value="avanzado">Avanzados</option>
                </select>
              </div>

              {/* Filtro por Ciudad */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ciudad
                </label>
                <input
                  type="text"
                  placeholder="Ej: Buenos Aires"
                  value={filters.city}
                  onChange={(e) => handleFilterChange('city', e.target.value)}
                  className="input-field w-full lg:w-auto"
                />
              </div>
            </div>

            {/* Botón Limpiar Filtros */}
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="text-gray-600 hover:text-gray-800 font-medium text-sm"
              >
                Limpiar Filtros
              </button>
            </div>
          </div>
        </div>

        {/* Estadísticas Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{tournaments.length}</div>
            <div className="text-sm text-gray-600">Torneos Encontrados</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {tournaments.filter(t => t.category === 'principiante').length}
            </div>
            <div className="text-sm text-gray-600">Principiantes</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {tournaments.reduce((sum, t) => sum + t.currentParticipants, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Participantes</div>
          </div>
        </div>

        {/* Lista de Torneos */}
        {tournaments.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {tournaments.map((tournament) => (
              <TournamentCard
                key={tournament._id}
                tournament={tournament}
                onRegister={handleRegister}
                onUnregister={handleUnregister}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No se encontraron torneos
            </h3>
            <p className="text-gray-500 mb-6">
              {filters.category || filters.city || filters.status !== 'upcoming' 
                ? 'Intenta con otros filtros' 
                : 'No hay torneos disponibles en este momento'
              }
            </p>
            {(filters.category || filters.city || filters.status !== 'upcoming') && (
              <button
                onClick={clearFilters}
                className="btn-primary"
              >
                Ver Todos los Torneos
              </button>
            )}
          </div>
        )}

        {/* Información para nuevos usuarios */}
        {!isAuthenticated && tournaments.length > 0 && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">
              ¿Quieres participar?
            </h3>
            <p className="text-blue-600 mb-4">
              Inicia sesión para inscribirte en los torneos y seguir tu progreso
            </p>
            <Link
              to="/login"
              className="btn-primary"
            >
              Iniciar Sesión
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Torneos