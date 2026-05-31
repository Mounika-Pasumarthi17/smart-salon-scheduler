// import axios from 'axios'

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
//   headers: { 'Content-Type': 'application/json' },
// })

// api.interceptors.request.use(config => {
//   const token = localStorage.getItem('access_token')
//   if (token) config.headers.Authorization = `Bearer ${token}`
//   return config
// })

// api.interceptors.response.use(
//   res => res,
//   async err => {
//     const original = err.config
//     if (err.response?.status === 401 && !original._retry) {
//       original._retry = true
//       const refresh = localStorage.getItem('refresh_token')
//       if (refresh) {
//         try {
//           const res = await axios.post(
//             `${import.meta.env.VITE_API_BASE_URL}/auth/token/refresh/`,
//             { refresh }
//           )
//           localStorage.setItem('access_token', res.data.access)
//           original.headers.Authorization = `Bearer ${res.data.access}`
//           return api(original)
//         } catch {
//           localStorage.clear()
//           window.location.href = '/login'
//         }
//       }
//     }
//     return Promise.reject(err)
//   }
// )

// export default api


import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

const api = axios.create({ baseURL: BASE, headers: { 'Content-Type': 'application/json' } })

api.interceptors.request.use(cfg => {
  const t = localStorage.getItem('access_token')
  if (t) cfg.headers.Authorization = `Bearer ${t}`
  return cfg
})

api.interceptors.response.use(res => res, async err => {
  const orig = err.config
  if (err.response?.status === 401 && !orig._retry) {
    orig._retry = true
    const refresh = localStorage.getItem('refresh_token')
    if (refresh) {
      try {
        const r = await axios.post(`${BASE}/auth/token/refresh/`, { refresh })
        localStorage.setItem('access_token', r.data.access)
        orig.headers.Authorization = `Bearer ${r.data.access}`
        return api(orig)
      } catch {
        localStorage.clear()
        window.location.href = '/login'
      }
    }
  }
  return Promise.reject(err)
})

export default api