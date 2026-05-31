// import { createContext, useState, useContext, useEffect } from 'react'
// import api from '../services/api'

// export const AuthContext = createContext(null)

// export function useAuth() {
//   return useContext(AuthContext)
// }

// export function AuthProvider({ children }) {
//   const [user, setUser]       = useState(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const token = localStorage.getItem('access_token')
//     if (token) {
//       api.get('/auth/profile/')
//         .then(res => setUser(res.data))
//         .catch(() => localStorage.clear())
//         .finally(() => setLoading(false))
//     } else {
//       setLoading(false)
//     }
//   }, [])

//   const login = async (email, password) => {
//     const res = await api.post('/auth/login/', { email, password })
//     localStorage.setItem('access_token',  res.data.tokens.access)
//     localStorage.setItem('refresh_token', res.data.tokens.refresh)
//     setUser(res.data.user)
//     return res.data
//   }

//   const register = async (data) => {
//     const res = await api.post('/auth/register/', data)
//     localStorage.setItem('access_token',  res.data.tokens.access)
//     localStorage.setItem('refresh_token', res.data.tokens.refresh)
//     setUser(res.data.user)
//     return res.data
//   }

//   const logout = () => {
//     const refresh = localStorage.getItem('refresh_token')
//     api.post('/auth/logout/', { refresh }).catch(() => {})
//     localStorage.clear()
//     setUser(null)
//   }

//   return (
//     <AuthContext.Provider value={{ user, loading, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }





import { createContext, useState, useEffect } from 'react'
import api from '../services/api'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      api.get('/auth/profile/')
        .then(r => setUser(r.data))
        .catch(() => { localStorage.clear(); setUser(null) })
        .finally(() => setLoading(false))
    } else setLoading(false)
  }, [])

  const login = async (email, password) => {
    const r = await api.post('/auth/login/', { email, password })
    localStorage.setItem('access_token',  r.data.tokens.access)
    localStorage.setItem('refresh_token', r.data.tokens.refresh)
    setUser(r.data.user)
    return r.data
  }

  const register = async data => {
    const r = await api.post('/auth/register/', data)
    localStorage.setItem('access_token',  r.data.tokens.access)
    localStorage.setItem('refresh_token', r.data.tokens.refresh)
    setUser(r.data.user)
    return r.data
  }

  const logout = () => {
    api.post('/auth/logout/', { refresh: localStorage.getItem('refresh_token') }).catch(() => {})
    localStorage.clear()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}