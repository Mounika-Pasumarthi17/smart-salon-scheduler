
// import api from './api'

// // ── Database (your Django backend) ──────────────────
// export const getSalons  = (params = {}) => api.get('/salons/', { params })
// export const getSalon   = (id)          => api.get(`/salons/${id}/`)
// export const addReview  = (id, data)    => api.post(`/salons/${id}/reviews/`, data)

// // ── OSM live search (hits Overpass via your backend) ─
// export const searchOSM  = (location, radius = 10000, q = 'hair salon') =>
//   api.get('/salons/search/', { params: { location, radius, q } })

// // ── Bulk sync OSM → your database ───────────────────
// export const syncSalonsFromOSM = (location, radius = 10000) =>
//   api.post('/salons/sync/', { location, radius, query: 'hair salon beauty' })

// // ── Save single OSM result to database ──────────────
// export const syncOneSalon = (osmPlace) =>
//   api.post('/salons/sync-one/', osmPlace)


import api from './api'

export const getSalons      = (params = {}) => api.get('/salons/', { params })
export const getSalon       = (id)           => api.get(`/salons/${id}/`)
export const searchOSM      = (location, radius = 10000) =>
  api.get('/salons/search/', { params: { location, radius } })
export const syncSalons     = (location, radius = 10000) =>
  api.post('/salons/sync/', { location, radius, query: 'hair salon beauty' })
export const addReview      = (id, data) => api.post(`/salons/${id}/reviews/`, data)