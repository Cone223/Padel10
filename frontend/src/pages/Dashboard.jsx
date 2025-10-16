import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/StatCard'

const Dashboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState(null)
  const [revenueData, setRevenueData] = useState([])
  const [activities, setActivities] = useState([])
  const [myBookings, setMyBookings] = useState([])
  const [myCourts, setMyCourts] = useState([])
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState('month')

  useEffect(() => {
    fetchDashboardData()
  }, [period])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      // Datos demo temporales
      setStats({
        totalUsers: 150,
        totalCourts: 25,
        totalBookings: 320,
        pendingBookings: 12,
        totalRevenue: 125000,
        monthlyRevenue: 25000,
        upcomingBookings: 5,
        totalSpent: 5000
      })
      
      setMyBookings([])
      setMyCourts([])
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (bookingId, newStatus) => {
    console.log('Actualizando estado de reserva:', bookingId, newStatus)
  }

  const renderTabContent = () => {
    if (loading) {
      return <div className="card p-8 animate-pulse">Cargando...</div>
    }

    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Reservas Totales"
                value={stats?.totalBookings || 0}
                icon={<BookingIcon />}
                color="blue"
              />
              <StatCard
                title="Próximas Reservas"
                value={stats?.upcomingBookings || 0}
                icon={<UpcomingIcon />}
                color="green"
              />
              <StatCard
                title="Total Gastado"
                value={`$${stats?.totalSpent?.toLocaleString() || 0}`}
                icon={<RevenueIcon />}
                color="purple"
              />
              <StatCard
                title="Cancha Favorita"
                value="Ninguna"
                icon={<FavoriteIcon />}
                color="yellow"
              />
            </div>
            
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Tus Próximas Reservas</h3>
              <p className="text-gray-500 text-center py-4">No tienes reservas próximas</p>
            </div>
          </div>
        )
      
      case 'bookings':
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Tus Reservas</h2>
            <p className="text-gray-500">No tienes reservas</p>
          </div>
        )
      
      case 'courts':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Mis Canchas</h2>
              <button className="btn-primary">Agregar Cancha</button>
            </div>
            <p className="text-gray-500">No tienes canchas registradas</p>
          </div>
        )
      
      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Tu Perfil</h2>
            <div className="card p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nombre</label>
                  <p className="text-gray-900">{user?.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <p className="text-gray-900">{user?.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Rol</label>
                  <p className="text-gray-900 capitalize">{user?.role}</p>
                </div>
              </div>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard {user?.role === 'admin' ? 'Administrador' : user?.role === 'owner' ? 'Dueño' : 'Personal'}
          </h1>
          <p className="text-gray-600 mt-2">
            Bienvenido de vuelta, {user?.name}
          </p>
        </div>

        {/* Tabs */}
        <div className="card mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {['overview', 'bookings', 'profile'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab === 'overview' && 'Resumen'}
                  {tab === 'bookings' && 'Reservas'}
                  {tab === 'profile' && 'Perfil'}
                </button>
              ))}
              {user?.role === 'owner' && (
                <button
                  onClick={() => setActiveTab('courts')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'courts'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Mis Canchas
                </button>
              )}
            </nav>
          </div>

          {/* Filtro de período */}
          {activeTab === 'overview' && (
            <div className="px-6 py-4 border-b border-gray-200">
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="input-field w-auto"
              >
                <option value="day">Hoy</option>
                <option value="week">Esta Semana</option>
                <option value="month">Este Mes</option>
                <option value="year">Este Año</option>
              </select>
            </div>
          )}

          {/* Contenido de la tab */}
          <div className="p-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

// Iconos (mantén estos igual)
const UsersIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" /></svg>)
const CourtIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>)
const BookingIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>)
const RevenueIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" /></svg>)
const PendingIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>)
const UpcomingIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>)
const FavoriteIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>)

export default Dashboard