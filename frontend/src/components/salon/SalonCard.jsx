// import { Link } from 'react-router-dom'

// export default function SalonCard({ salon }) {
//   const rating = parseFloat(salon.rating || 0)
//   const stars  = Math.round(rating)

//   return (
//     <Link to={`/salons/${salon.id}`} style={{ textDecoration: 'none', display: 'block' }}>
//       <div style={{
//         background: 'white', borderRadius: 18, overflow: 'hidden',
//         border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)',
//         transition: 'all 0.25s ease', cursor: 'pointer',
//       }}
//       onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
//       onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}>

//         {/* Image */}
//         <div style={{
//           height: 180, background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
//           position: 'relative', overflow: 'hidden',
//         }}>
//           {salon.photo_url ? (
//             <img src={salon.photo_url} alt={salon.name}
//               style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//               onError={e => e.target.style.display = 'none'} />
//           ) : (
//             <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center',
//                           justifyContent: 'center', fontSize: '3rem', opacity: 0.4 }}>✂️</div>
//           )}
//           {/* Rating pill */}
//           {rating > 0 && (
//             <div style={{
//               position: 'absolute', top: 12, right: 12,
//               background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)',
//               borderRadius: 99, padding: '4px 10px',
//               display: 'flex', alignItems: 'center', gap: 4,
//             }}>
//               <span style={{ color: '#c9a84c', fontSize: '0.8rem' }}>★</span>
//               <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: 600 }}>{rating.toFixed(1)}</span>
//             </div>
//           )}
//         </div>

//         {/* Content */}
//         <div style={{ padding: '18px 20px 20px' }}>
//           <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.05rem',
//                        fontWeight: 600, color: 'var(--charcoal)', marginBottom: 6,
//                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//             {salon.name}
//           </h3>
//           <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: 14,
//                       display: '-webkit-box', WebkitLineClamp: 2,
//                       WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
//             📍 {salon.address}
//           </p>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//             <div style={{ display: 'flex', gap: 2 }}>
//               {[1,2,3,4,5].map(i => (
//                 <span key={i} style={{ color: i <= stars ? '#c9a84c' : '#e0dbd3', fontSize: '0.75rem' }}>★</span>
//               ))}
//               <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginLeft: 4 }}>
//                 ({salon.total_ratings || 0})
//               </span>
//             </div>
//             <span style={{
//               fontSize: '0.75rem', color: '#c9a84c', fontWeight: 600,
//               background: '#fdf3d7', padding: '3px 10px', borderRadius: 99,
//             }}>
//               Book now →
//             </span>
//           </div>
//         </div>
//       </div>
//     </Link>
//   )
// }



import { Link } from 'react-router-dom'

export default function SalonCard({ salon }) {
  const rating = parseFloat(salon.rating || 0)
  const stars  = Math.round(rating)
  return (
    <Link to={`/salons/${salon.id}`} style={{ textDecoration:'none', display:'block' }}>
      <div style={{ background:'white', borderRadius:18, overflow:'hidden', border:'1px solid var(--border)', boxShadow:'var(--shadow-sm)', transition:'all 0.25s', cursor:'pointer', height:'100%' }}
        onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='var(--shadow-md)' }}
        onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='var(--shadow-sm)' }}>
        <div style={{ height:180, background:'linear-gradient(160deg,#1a1a2e,#16213e)', position:'relative', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3.5rem', opacity:0.5 }}>
          ✂️
          {rating > 0 && (
            <div style={{ position:'absolute', top:12, right:12, background:'rgba(0,0,0,0.65)', backdropFilter:'blur(8px)', borderRadius:99, padding:'4px 10px', display:'flex', alignItems:'center', gap:4 }}>
              <span style={{ color:'#c9a84c', fontSize:'0.8rem' }}>★</span>
              <span style={{ color:'white', fontSize:'0.8rem', fontWeight:600 }}>{rating.toFixed(1)}</span>
            </div>
          )}
          {salon.practitioners_count > 0 && (
            <div style={{ position:'absolute', bottom:12, left:12, background:'rgba(0,0,0,0.55)', backdropFilter:'blur(8px)', borderRadius:99, padding:'3px 10px' }}>
              <span style={{ color:'rgba(255,255,255,0.8)', fontSize:'0.75rem' }}>💇 {salon.practitioners_count} stylist{salon.practitioners_count!==1?'s':''}</span>
            </div>
          )}
        </div>
        <div style={{ padding:'18px 20px 20px' }}>
          <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.05rem', fontWeight:600, marginBottom:6, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{salon.name}</h3>
          <p style={{ color:'var(--text-muted)', fontSize:'0.8rem', marginBottom:14, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden', lineHeight:1.5 }}>
            📍 {salon.address || 'Location from OpenStreetMap'}
          </p>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ display:'flex', gap:1, alignItems:'center' }}>
              {[1,2,3,4,5].map(i => <span key={i} style={{ color: i<=stars ? '#c9a84c':'#e0dbd3', fontSize:'0.75rem' }}>★</span>)}
              <span style={{ color:'var(--text-muted)', fontSize:'0.75rem', marginLeft:4 }}>({salon.total_ratings||0})</span>
            </div>
            <span style={{ fontSize:'0.75rem', color:'#c9a84c', fontWeight:600, background:'#fdf3d7', padding:'3px 10px', borderRadius:99 }}>View →</span>
          </div>
        </div>
      </div>
    </Link>
  )
}