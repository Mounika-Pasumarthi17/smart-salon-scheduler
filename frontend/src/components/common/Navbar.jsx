// import { useState, useEffect } from 'react'
// import { Link, useNavigate, useLocation } from 'react-router-dom'
// import { useAuth } from '../../hooks/useAuth'

// export default function Navbar() {
//   const { user, logout }    = useAuth()
//   const navigate            = useNavigate()
//   const location            = useLocation()
//   const [scrolled, setScrolled] = useState(false)
//   const [menuOpen, setMenuOpen] = useState(false)

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20)
//     window.addEventListener('scroll', onScroll)
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   const isActive = (path) => location.pathname === path

//   return (
//     <nav style={{
//       position: 'sticky', top: 0, zIndex: 100,
//       background: scrolled ? 'rgba(250,249,246,0.95)' : 'rgba(250,249,246,0.8)',
//       backdropFilter: 'blur(16px)',
//       borderBottom: scrolled ? '1px solid #e8e4df' : '1px solid transparent',
//       transition: 'all 0.3s ease',
//     }}>
//       <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px',
//                     display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>

//         {/* Logo */}
//         <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
//           <div style={{
//             width: 38, height: 38, borderRadius: 10,
//             background: 'linear-gradient(135deg, #c9a84c, #9a7535)',
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//             fontSize: 18, boxShadow: '0 4px 12px rgba(201,168,76,0.3)',
//           }}>✂️</div>
//           <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.25rem',
//                          fontWeight: 700, color: '#1a1a2e', letterSpacing: '-0.01em' }}>
//             Smart<span style={{ color: '#c9a84c' }}>Salon</span>
//           </span>
//         </Link>

//         {/* Nav links */}
//         <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//           <NavLink to="/salons" active={isActive('/salons')}>Salons</NavLink>

//           {user ? (
//             <>
//               <NavLink to="/my-bookings" active={isActive('/my-bookings')}>My Bookings</NavLink>
//               {user.role === 'admin' && (
//                 <NavLink to="/admin" active={location.pathname.startsWith('/admin')}>Admin</NavLink>
//               )}
//               <div style={{ width: 1, height: 24, background: '#e8e4df', margin: '0 8px' }} />
//               <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//                 <div style={{
//                   width: 34, height: 34, borderRadius: '50%',
//                   background: 'linear-gradient(135deg, #fdf3d7, #e8c97a)',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   fontSize: '0.8rem', fontWeight: 600, color: '#9a7535',
//                 }}>
//                   {user.first_name?.[0]?.toUpperCase()}
//                 </div>
//                 <span style={{ fontSize: '0.875rem', color: '#1a1a2e', fontWeight: 500 }}>
//                   {user.first_name}
//                 </span>
//                 <button onClick={() => { logout(); navigate('/') }}
//                   className="btn-secondary" style={{ padding: '7px 16px', fontSize: '0.8rem' }}>
//                   Logout
//                 </button>
//               </div>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="btn-ghost">Login</Link>
//               <Link to="/register" className="btn-primary" style={{ padding: '9px 20px' }}>
//                 Get Started
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   )
// }

// function NavLink({ to, active, children }) {
//   return (
//     <Link to={to} style={{
//       textDecoration: 'none',
//       padding: '8px 14px',
//       borderRadius: 8,
//       fontSize: '0.9rem',
//       fontWeight: active ? 600 : 400,
//       color: active ? '#c9a84c' : '#5a5a6e',
//       background: active ? '#fdf3d7' : 'transparent',
//       transition: 'all 0.15s',
//     }}
//     onMouseEnter={e => { if (!active) { e.target.style.color = '#1a1a2e'; e.target.style.background = '#f0ede8' }}}
//     onMouseLeave={e => { if (!active) { e.target.style.color = '#5a5a6e'; e.target.style.background = 'transparent' }}}>
//       {children}
//     </Link>
//   )
// }




import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const { user, logout }       = useAuth()
  const navigate               = useNavigate()
  const location               = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const active = path => location.pathname === path || location.pathname.startsWith(path + '/')

  return (
    <nav style={{
      position:'sticky', top:0, zIndex:100,
      background: scrolled ? 'rgba(250,249,246,0.97)' : 'rgba(250,249,246,0.85)',
      backdropFilter:'blur(16px)',
      borderBottom: scrolled ? '1px solid #e8e4df' : '1px solid transparent',
      transition:'all 0.3s ease',
    }}>
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px', display:'flex', alignItems:'center', justifyContent:'space-between', height:68 }}>
        <Link to="/" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:38, height:38, borderRadius:10, background:'linear-gradient(135deg,#c9a84c,#9a7535)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, boxShadow:'0 4px 12px rgba(201,168,76,0.3)' }}>✂️</div>
          <span style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.25rem', fontWeight:700, color:'#1a1a2e' }}>
            Smart<span style={{ color:'#c9a84c' }}>Salon</span>
          </span>
        </Link>

        <div style={{ display:'flex', alignItems:'center', gap:4 }}>
          {[{ to:'/salons', label:'Salons' }].map(l => (
            <Link key={l.to} to={l.to} style={{
              textDecoration:'none', padding:'8px 14px', borderRadius:8, fontSize:'0.9rem',
              fontWeight: active(l.to) ? 600 : 400,
              color:      active(l.to) ? '#c9a84c' : '#5a5a6e',
              background: active(l.to) ? '#fdf3d7' : 'transparent',
            }}>{l.label}</Link>
          ))}

          {user ? (
            <>
              <Link to="/my-bookings" style={{ textDecoration:'none', padding:'8px 14px', borderRadius:8, fontSize:'0.9rem',
                fontWeight: active('/my-bookings') ? 600:400, color: active('/my-bookings') ? '#c9a84c':'#5a5a6e',
                background: active('/my-bookings') ? '#fdf3d7':'transparent' }}>My Bookings</Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ textDecoration:'none', padding:'8px 14px', borderRadius:8, fontSize:'0.9rem',
                  fontWeight: active('/admin') ? 600:400, color: active('/admin') ? '#c9a84c':'#5a5a6e',
                  background: active('/admin') ? '#fdf3d7':'transparent' }}>Admin</Link>
              )}
              <div style={{ width:1, height:24, background:'#e8e4df', margin:'0 8px' }} />
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <div style={{ width:34, height:34, borderRadius:'50%', background:'linear-gradient(135deg,#fdf3d7,#e8c97a)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', fontWeight:600, color:'#9a7535' }}>
                  {user.first_name?.[0]?.toUpperCase()}
                </div>
                <span style={{ fontSize:'0.875rem', color:'#1a1a2e', fontWeight:500 }}>{user.first_name}</span>
                <button onClick={() => { logout(); navigate('/') }}
                  style={{ padding:'7px 16px', borderRadius:8, border:'1.5px solid #e8e4df', background:'white', cursor:'pointer', fontSize:'0.8rem', color:'#5a5a6e', fontFamily:'"DM Sans",sans-serif' }}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login"    style={{ textDecoration:'none', padding:'8px 16px', borderRadius:8, fontSize:'0.9rem', color:'#5a5a6e' }}>Login</Link>
              <Link to="/register" style={{ textDecoration:'none', padding:'9px 20px', borderRadius:8, fontSize:'0.9rem', fontWeight:500, color:'white', background:'linear-gradient(135deg,#c9a84c,#9a7535)', boxShadow:'0 4px 14px rgba(201,168,76,0.35)' }}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}