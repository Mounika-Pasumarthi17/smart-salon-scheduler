import api from './api'

export const getServices      = (salon_id) => api.get('/bookings/services/', { params: salon_id ? { salon_id } : {} })
export const holdSlot         = (data)     => api.post('/bookings/hold/', data)
export const confirmBook      = (id)       => api.post(`/bookings/${id}/confirm/`)
export const cancelBook       = (id)       => api.post(`/bookings/${id}/cancel/`)
export const rescheduleBook   = (id, data) => api.post(`/bookings/${id}/reschedule/`, data)
export const getRefundPolicy  = (id)       => api.get(`/bookings/${id}/refund-policy/`)
export const getMyBookings    = ()         => api.get('/bookings/my/')
export const getAllBookings    = ()         => api.get('/bookings/all/')
export const joinWaitlist     = (data)     => api.post('/bookings/waitlist/join/', data)
export const markNoShow       = (id)       => api.post(`/bookings/${id}/no-show/`)