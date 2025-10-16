import api from './usersApi'

export const bookingsApi = {
  // Crear reserva
  create: (bookingData) => api.post('/bookings', bookingData),

  // Obtener mis reservas
  getMyBookings: (filters = {}) => {
    const params = new URLSearchParams()
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key])
      }
    })
    return api.get(`/bookings/my-bookings?${params}`)
  },

  // Obtener reservas de mis canchas (owners)
  getCourtBookings: (filters = {}) => {
    const params = new URLSearchParams()
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key])
      }
    })
    return api.get(`/bookings/court-bookings?${params}`)
  },

  // Obtener reserva específica
  getById: (id) => api.get(`/bookings/${id}`),

  // Actualizar estado (owner/admin)
  updateStatus: (id, statusData) => api.patch(`/bookings/${id}/status`, statusData),

  // Cancelar reserva (usuario)
  cancel: (id) => api.patch(`/bookings/${id}/cancel`),

  // Obtener disponibilidad
  getAvailability: (courtId, date) => 
    api.get(`/bookings/availability/${courtId}${date ? `?date=${date}` : ''}`)
}