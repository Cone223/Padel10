import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { courtsApi } from '../api/courtsApi'

const Buscar = () => {
  const [courts, setCourts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    city: '',
    minPrice: '',
    maxPrice: '',
    courtType: ''
  })

  useEffect(() => {
    loadCourts()
  }, [])

  const loadCourts = async () => {
    try {
      const response = await courtsApi.getAll(filters)
      setCourts(response.data.data.courts)
    } catch (error) {
      console.error('Error cargando canchas:', error)
      // Datos de demo en caso de error
      setCourts([
        {
          id: '1',
          name: 'Pádel Center Buenos Aires',
          description: 'Canchas profesionales con iluminación LED',
          address: { city: 'Buenos Aires', street: 'Av. Corrientes 1234' },
          pricePerHour: 2500,
          courtType: 'cristal',
          facilities: ['vestuarios', 'duchas', 'iluminacion'],
          rating: 4.5
        },
        {
          id: '2',
          name: 'Pádel Premium Palermo', 
          description: 'Canchas de última generación en Palermo',
          address: { city: 'Buenos Aires', street: 'Av. Santa Fe 3256' },
          pricePerHour: 3000,
          courtType: 'hormigon', 
          facilities: ['vestuarios', 'bar', 'parking'],
          rating: 4.8
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleSearch = (e) => {
    e.preventDefault()
    loadCourts()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando canchas...</p>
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
            Encuentra tu Cancha Ideal
          </h1>
          <p className="text-xl text-gray-600">
            Descubre las mejores canchas de pádel en tu ciudad
          </p>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ciudad
              </label>
              <input
                type="text"
                value={filters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
                placeholder="Ej: Buenos Aires"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio Mínimo
              </label>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                placeholder="$0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio Máximo
              </label>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                placeholder="$10000"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Cancha
              </label>
              <select
                value={filters.courtType}
                onChange={(e) => handleFilterChange('courtType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Todos</option>
                <option value="cristal">Cristal</option>
                <option value="hormigon">Hormigón</option>
                <option value="cesped artificial">Césped Artificial</option>
              </select>
            </div>
            
            <div className="md:col-span-4">
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              >
                Buscar Canchas
              </button>
            </div>
          </form>
        </div>

        {/* Lista de Canchas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courts.map((court) => (
            <div key={court.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <span className="text-white text-lg font-semibold">{court.name}</span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{court.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{court.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 text-gray-700">{court.rating}</span>
                  </div>
                  <span className="text-2xl font-bold text-green-600">${court.pricePerHour}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{court.address.city}</span>
                  <span className="capitalize">{court.courtType}</span>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {court.facilities?.slice(0, 3).map((facility, index) => (
                    <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                      {facility}
                    </span>
                  ))}
                </div>
                
                <Link
                  to={`/cancha/${court.id}`}
                  className="block w-full bg-green-600 hover:bg-green-700 text-white text-center font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Ver Detalles
                </Link>
              </div>
            </div>
          ))}
        </div>

        {courts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🏸</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No se encontraron canchas</h3>
            <p className="text-gray-500">Intenta con otros filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Buscar