// import api from './api'

// export const getPractitioners  = (salonId) =>
//   api.get('/practitioners/', { params: salonId ? { salon_id: salonId } : {} })

// export const getPractitioner   = (id)      => api.get(`/practitioners/${id}/`)
// export const getSlots          = (id, date) => api.get(`/practitioners/${id}/slots/`, { params: { date } })
// export const getSmartMatch     = (params)   => api.get('/practitioners/smart-match/', { params })


import api from './api'

export const getPractitioners = (salonId) =>
  api.get('/practitioners/', { params: salonId ? { salon_id: salonId } : {} })
export const getPractitioner  = (id)      => api.get(`/practitioners/${id}/`)
export const getSlots         = (id, date) => api.get(`/practitioners/${id}/slots/`, { params: { date } })
export const getSmartMatch    = (params)   => api.get('/practitioners/smart-match/', { params })