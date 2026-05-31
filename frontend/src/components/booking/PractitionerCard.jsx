// import { Link } from 'react-router-dom'

// export default function PractitionerCard({ practitioner: p, compact = false }) {
//   const rating = parseFloat(p.rating || 0)

//   return (
//     <div style={{
//       background: 'white', borderRadius: 16, border: '1px solid var(--border)',
//       overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
//       transition: 'all 0.25s', cursor: 'pointer',
//     }}
//     onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
//     onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}>

//       {/* Top color strip */}
//       <div style={{ height: 6, background: 'linear-gradient(to right, #c9a84c, #9a7535)' }} />

//       <div style={{ padding: '18px 20px 20px' }}>
//         <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>

//           {/* Avatar */}
//           <div style={{
//             width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
//             background: 'linear-gradient(135deg, #fdf3d7, #e8c97a)',
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//             fontFamily: '"Playfair Display",serif', fontSize: '1.3rem',
//             fontWeight: 700, color: '#9a7535',
//             border: '2px solid #fdf3d7',
//             boxShadow: '0 4px 12px rgba(201,168,76,0.2)',
//           }}>
//             {p.user?.first_name?.[0]?.toUpperCase() || 'S'}
//           </div>

//           <div style={{ flex: 1 }}>
//             <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1rem',
//                          fontWeight: 600, color: 'var(--charcoal)', marginBottom: 2 }}>
//               {p.user?.full_name || 'Stylist'}
//             </h3>
//             <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 4 }}>
//               {p.salon_name}
//             </p>

//             {/* Rating */}
//             <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
//               <div style={{ display: 'flex', gap: 1 }}>
//                 {[1,2,3,4,5].map(i => (
//                   <span key={i} style={{ color: i <= Math.round(rating) ? '#c9a84c' : '#e0dbd3',
//                                          fontSize: '0.7rem' }}>★</span>
//                 ))}
//               </div>
//               <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#9a7535' }}>
//                 {rating.toFixed(1)}
//               </span>
//               <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
//                 · {p.experience_years} yrs
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Specialties */}
//         {p.specialties?.length > 0 && (
//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
//             {p.specialties.map(s => (
//               <span key={s} style={{
//                 background: '#fdf3d7', color: '#9a7535',
//                 border: '1px solid #f5e4a8', borderRadius: 99,
//                 padding: '2px 10px', fontSize: '0.72rem', fontWeight: 500,
//               }}>
//                 {s}
//               </span>
//             ))}
//           </div>
//         )}

//         {/* Bio preview */}
//         {p.bio && (
//           <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 14,
//                       lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2,
//                       WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
//             {p.bio}
//           </p>
//         )}

//         {/* Book button */}
//         <Link to={`/book/${p.id}`}
//           style={{ textDecoration: 'none' }}>
//           <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: '0.875rem' }}>
//             Book Appointment →
//           </button>
//         </Link>
//       </div>
//     </div>
//   )
// }




import { Link } from 'react-router-dom'

export default function PractitionerCard({ practitioner: p }) {
  const rating = parseFloat(p.rating || 0)
  return (
    <div style={{ background:'white', borderRadius:16, border:'1px solid var(--border)', overflow:'hidden', boxShadow:'var(--shadow-sm)', transition:'all 0.25s' }}
      onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='var(--shadow-md)' }}
      onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='var(--shadow-sm)' }}>
      <div style={{ height:5, background:'linear-gradient(to right,#c9a84c,#9a7535)' }} />
      <div style={{ padding:'18px 20px 20px' }}>
        <div style={{ display:'flex', gap:14, alignItems:'flex-start', marginBottom:14 }}>
          <div style={{ width:50, height:50, borderRadius:'50%', background:'linear-gradient(135deg,#fdf3d7,#e8c97a)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'"Playfair Display",serif', fontSize:'1.2rem', fontWeight:700, color:'#9a7535', flexShrink:0 }}>
            {p.user?.first_name?.[0]?.toUpperCase() || 'S'}
          </div>
          <div style={{ flex:1 }}>
            <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'0.95rem', fontWeight:600, marginBottom:2 }}>{p.user?.full_name || 'Stylist'}</h3>
            <p style={{ fontSize:'0.78rem', color:'var(--text-muted)', marginBottom:4 }}>{p.salon_name}</p>
            <div style={{ display:'flex', alignItems:'center', gap:4 }}>
              {[1,2,3,4,5].map(i => <span key={i} style={{ color: i<=Math.round(rating) ? '#c9a84c':'#e0dbd3', fontSize:'0.7rem' }}>★</span>)}
              <span style={{ fontSize:'0.75rem', fontWeight:600, color:'#9a7535' }}>{rating.toFixed(1)}</span>
              <span style={{ fontSize:'0.7rem', color:'var(--text-muted)' }}>· {p.experience_years || 0} yrs</span>
            </div>
          </div>
        </div>
        {p.specialties?.length > 0 && (
          <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginBottom:14 }}>
            {p.specialties.map(s => (
              <span key={s} style={{ background:'#fdf3d7', color:'#9a7535', border:'1px solid #f5e4a8', borderRadius:99, padding:'2px 9px', fontSize:'0.7rem', fontWeight:500 }}>{s}</span>
            ))}
          </div>
        )}
        {p.bio && <p style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:14, lineHeight:1.5, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{p.bio}</p>}
        <Link to={`/book/${p.id}`} style={{ textDecoration:'none', display:'block' }}>
          <button className="btn-primary" style={{ width:'100%', padding:'10px', fontSize:'0.875rem' }}>Book Appointment →</button>
        </Link>
      </div>
    </div>
  )
}