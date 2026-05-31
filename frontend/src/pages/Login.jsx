// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../hooks/useAuth'

// export default function Login() {
//   const { login }    = useAuth()
//   const navigate     = useNavigate()
//   const [form, setForm]   = useState({ email: '', password: '' })
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       await login(form.email, form.password)
//       navigate('/')
//     } catch (err) {
//       setError(err.response?.data?.non_field_errors?.[0] || 'Invalid email or password.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//       <div className="card w-full max-w-md">
//         <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Welcome back</h1>
//         {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg">{error}</p>}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="text-sm font-medium text-gray-700 block mb-1">Email</label>
//             <input type="email" required className="input"
//               value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-gray-700 block mb-1">Password</label>
//             <input type="password" required className="input"
//               value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
//           </div>
//           <button type="submit" disabled={loading} className="btn-primary w-full">
//             {loading ? 'Signing in...' : 'Sign In'}
//           </button>
//         </form>
//         <p className="text-center text-sm text-gray-500 mt-4">
//           Don't have an account? <Link to="/register" className="text-purple-600 font-medium">Sign up</Link>
//         </p>
//       </div>
//     </div>
//   )
// }


import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const { login }   = useAuth()
  const navigate    = useNavigate()
  const [form, setForm]     = useState({ email: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.non_field_errors?.[0] || 'Invalid email or password.')
    } finally { setLoading(false) }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(160deg, #faf9f6 0%, #f0ede8 100%)',
    }}>
      {/* Left panel */}
      <div style={{
        flex: 1, display: 'none', background: 'linear-gradient(160deg, #1a1a2e, #0f3460)',
        alignItems: 'center', justifyContent: 'center', padding: 48, flexDirection: 'column',
      }} className="lg-show">
        <div style={{ fontSize: '4rem', marginBottom: 24 }}>✂️</div>
        <h2 style={{ fontFamily: '"Playfair Display", serif', color: 'white',
                     fontSize: '1.8rem', textAlign: 'center', marginBottom: 16 }}>
          Welcome back to<br />
          <span style={{ color: '#c9a84c' }}>SmartSalon</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', maxWidth: 280 }}>
          Your next perfect style is just a booking away.
        </p>
      </div>

      {/* Right panel — form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ marginBottom: 36, textAlign: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem',
                             fontWeight: 700, color: '#1a1a2e' }}>
                Smart<span style={{ color: '#c9a84c' }}>Salon</span>
              </span>
            </Link>
            <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.7rem',
                         fontWeight: 700, color: 'var(--charcoal)', marginTop: 24, marginBottom: 6 }}>
              Sign in
            </h1>
           
          </div>

          {error && (
            <div style={{
              background: '#fde8e8', border: '1px solid #fca5a5', borderRadius: 10,
              padding: '12px 16px', marginBottom: 20, color: '#b91c1c', fontSize: '0.875rem',
            }}>
              ⚠ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)',
                             letterSpacing: '0.04em' }}>EMAIL ADDRESS</span>
              <input type="email" required className="input"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)',
                             letterSpacing: '0.04em' }}>PASSWORD</span>
              <input type="password" required className="input"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
            </label>
            <button type="submit" disabled={loading} className="btn-primary"
              style={{ width: '100%', padding: '13px', fontSize: '0.95rem', marginTop: 4 }}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
          <br></br>
           <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: '#c9a84c', fontWeight: 500, textDecoration: 'none' }}>
                Sign up 
              </Link>
            </p>
        </div>
      </div>
    </div>
  )
}