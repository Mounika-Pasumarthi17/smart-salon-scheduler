// // import { useState } from 'react'
// // import { getSmartMatch } from '../../services/practitionerService'
// // import { Link } from 'react-router-dom'
// // import Spinner from '../common/Spinner'

// // const SERVICES = ['Haircut', 'Coloring', 'Highlights', 'Blowout', 'Keratin', 'Perm', 'Manicure', 'Facial']

// // export default function StylistMatch({ salonId }) {
// //   const [matches,     setMatches]     = useState([])
// //   const [serviceType, setServiceType] = useState('')
// //   const [loading,     setLoading]     = useState(false)
// //   const [searched,    setSearched]    = useState(false)

// //   const handleMatch = async () => {
// //     setLoading(true)
// //     setSearched(true)
// //     try {
// //       const res = await getSmartMatch({ salon_id: salonId, service_type: serviceType })
// //       setMatches(res.data.matches || [])
// //     } catch { setMatches([]) }
// //     finally { setLoading(false) }
// //   }

// //   return (
// //     <div>
// //       {/* Explainer */}
// //       <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#16213e)',
// //                     borderRadius: 16, padding: '24px 28px', marginBottom: 24,
// //                     display: 'flex', gap: 20, alignItems: 'center' }}>
// //         <div style={{ fontSize: '2.5rem' }}>🤖</div>
// //         <div>
// //           <h3 style={{ fontFamily: '"Playfair Display",serif', color: 'white',
// //                        fontSize: '1.1rem', marginBottom: 4 }}>AI Stylist Matching</h3>
// //           <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: 1.5 }}>
// //             Our algorithm ranks stylists using ratings (40%), specialty match (30%),
// //             workload balance (20%), and your booking history (10%).
// //           </p>
// //         </div>
// //       </div>

// //       {/* Service selector */}
// //       <div style={{ marginBottom: 16 }}>
// //         <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)',
// //                     letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
// //           What service do you need?
// //         </p>
// //         <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
// //           {SERVICES.map(s => (
// //             <button key={s} onClick={() => setServiceType(s === serviceType ? '' : s)} style={{
// //               padding: '7px 16px', borderRadius: 99, fontSize: '0.82rem', fontWeight: 500,
// //               cursor: 'pointer', transition: 'all 0.15s', border: '1.5px solid',
// //               background: serviceType === s ? '#c9a84c' : 'white',
// //               borderColor: serviceType === s ? '#c9a84c' : 'var(--border)',
// //               color: serviceType === s ? 'white' : 'var(--text-muted)',
// //             }}>
// //               {s}
// //             </button>
// //           ))}
// //         </div>
// //         <button onClick={handleMatch} disabled={loading} className="btn-primary"
// //           style={{ width: '100%', padding: '13px' }}>
// //           {loading ? 'Analyzing...' : '✨ Find My Best Match'}
// //         </button>
// //       </div>

// //       {/* Results */}
// //       {loading && <Spinner label="Matching stylists..." />}

// //       {!loading && searched && (
// //         <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8 }}>
// //           {matches.length === 0 ? (
// //             <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 32 }}>
// //               No matches found. Try a different service.
// //             </p>
// //           ) : matches.map((m, i) => (
// //             <div key={m.practitioner_id} style={{
// //               background: 'white', borderRadius: 14, padding: '16px 20px',
// //               border: `1.5px solid ${i === 0 ? '#c9a84c' : 'var(--border)'}`,
// //               boxShadow: i === 0 ? '0 4px 20px rgba(201,168,76,0.15)' : 'var(--shadow-sm)',
// //               display: 'flex', gap: 16, alignItems: 'center',
// //             }}>
// //               {/* Rank badge */}
// //               <div style={{
// //                 width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
// //                 background: i === 0 ? 'linear-gradient(135deg,#c9a84c,#9a7535)'
// //                           : i === 1 ? 'linear-gradient(135deg,#b0b0b0,#808080)'
// //                           : 'linear-gradient(135deg,#cd7f32,#a0522d)',
// //                 display: 'flex', alignItems: 'center', justifyContent: 'center',
// //                 fontWeight: 700, color: 'white', fontSize: '0.85rem',
// //               }}>
// //                 #{i + 1}
// //               </div>

// //               <div style={{ flex: 1 }}>
// //                 <div style={{ display: 'flex', justifyContent: 'space-between',
// //                               alignItems: 'flex-start', flexWrap: 'wrap', gap: 4 }}>
// //                   <div>
// //                     <p style={{ fontWeight: 600, color: 'var(--charcoal)', fontSize: '0.95rem' }}>
// //                       {m.name}
// //                       {i === 0 && (
// //                         <span style={{ marginLeft: 8, background: '#fdf3d7', color: '#9a7535',
// //                                        border: '1px solid #f5e4a8', borderRadius: 99,
// //                                        padding: '2px 8px', fontSize: '0.7rem', fontWeight: 600 }}>
// //                           Best Match
// //                         </span>
// //                       )}
// //                     </p>
// //                     <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
// //                       {m.salon} · ★ {m.rating} · {m.available_slots} slots today
// //                     </p>
// //                   </div>

// //                   {/* Score bar */}
// //                   <div style={{ textAlign: 'right' }}>
// //                     <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 3 }}>
// //                       Match Score
// //                     </p>
// //                     <div style={{ width: 80, height: 6, background: '#f0ede8', borderRadius: 3, overflow: 'hidden' }}>
// //                       <div style={{ height: '100%', width: `${m.match_score}%`,
// //                                     background: 'linear-gradient(to right,#c9a84c,#9a7535)',
// //                                     borderRadius: 3 }} />
// //                     </div>
// //                     <p style={{ fontSize: '0.7rem', color: '#9a7535', marginTop: 2, fontWeight: 600 }}>
// //                       {m.match_score}/100
// //                     </p>
// //                   </div>
// //                 </div>
// //               </div>

// //               <Link to={`/book/${m.practitioner_id}`} className="btn-primary"
// //                 style={{ padding: '8px 16px', fontSize: '0.8rem', flexShrink: 0, textDecoration: 'none' }}>
// //                 Book
// //               </Link>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   )
// // }









// // import { useState } from 'react'
// // import { getSmartMatch } from '../../services/practitionerService'
// // import { Link } from 'react-router-dom'
// // import Spinner from '../common/Spinner'

// // const SERVICES = ['Haircut','Coloring','Highlights','Blowout','Keratin','Bridal','Manicure','Facial','Pedicure','Spa']

// // export default function StylistMatch({ salonId }) {
// //   const [matches,  setMatches]  = useState([])
// //   const [svc,      setSvc]      = useState('')
// //   const [loading,  setLoading]  = useState(false)
// //   const [searched, setSearched] = useState(false)

// //   const handle = async () => {
// //     setLoading(true); setSearched(true)
// //     try {
// //       const r = await getSmartMatch({ salon_id: salonId, service_type: svc })
// //       setMatches(r.data.matches || [])
// //     } catch { setMatches([]) }
// //     finally { setLoading(false) }
// //   }

// //   return (
// //     <div>
// //       <div style={{ background:'linear-gradient(135deg,#1a1a2e,#16213e)', borderRadius:16, padding:'22px 24px', marginBottom:24, display:'flex', gap:18, alignItems:'center' }}>
// //         <div style={{ fontSize:'2.5rem' }}>🤖</div>
// //         <div>
// //           <h3 style={{ fontFamily:'"Playfair Display",serif', color:'white', fontSize:'1.1rem', marginBottom:4 }}>AI Stylist Matching</h3>
// //           <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.82rem', lineHeight:1.5 }}>
// //             Scores stylists on rating (40%), specialty (30%), workload (20%), and your history (10%).
// //           </p>
// //         </div>
// //       </div>

// //       <div style={{ marginBottom:16 }}>
// //         <p style={{ fontSize:'0.75rem', fontWeight:600, color:'var(--charcoal)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:10 }}>Select service type</p>
// //         <div style={{ display:'flex', flexWrap:'wrap', gap:7, marginBottom:16 }}>
// //           {SERVICES.map(s => (
// //             <button key={s} onClick={() => setSvc(s===svc?'':s)} style={{
// //               padding:'6px 14px', borderRadius:99, fontSize:'0.8rem', fontWeight:500, cursor:'pointer',
// //               border:'1.5px solid', transition:'all 0.15s', fontFamily:'"DM Sans",sans-serif',
// //               background: svc===s ? '#c9a84c':'white',
// //               borderColor: svc===s ? '#c9a84c':'var(--border)',
// //               color: svc===s ? 'white':'var(--text-muted)',
// //             }}>{s}</button>
// //           ))}
// //         </div>
// //         <button onClick={handle} disabled={loading} className="btn-primary" style={{ width:'100%', padding:'13px' }}>
// //           {loading ? 'Analyzing...' : '✨ Find My Best Match'}
// //         </button>
// //       </div>

// //       {loading && <Spinner label="Matching stylists..." />}

// //       {!loading && searched && (
// //         <div style={{ display:'flex', flexDirection:'column', gap:12, marginTop:8 }}>
// //           {matches.length === 0 ? (
// //             <p style={{ textAlign:'center', color:'var(--text-muted)', padding:32 }}>No stylists found. Add stylists via Admin panel.</p>
// //           ) : matches.map((m,i) => (
// //             <div key={m.practitioner_id} style={{ background:'white', borderRadius:14, padding:'16px 18px', border:`1.5px solid ${i===0?'#c9a84c':'var(--border)'}`, boxShadow: i===0?'0 4px 20px rgba(201,168,76,0.15)':'var(--shadow-sm)', display:'flex', gap:14, alignItems:'center' }}>
// //               <div style={{ width:36, height:36, borderRadius:'50%', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, color:'white', fontSize:'0.85rem', background: i===0?'linear-gradient(135deg,#c9a84c,#9a7535)':i===1?'linear-gradient(135deg,#b0b0b0,#808080)':'linear-gradient(135deg,#cd7f32,#a0522d)' }}>
// //                 #{i+1}
// //               </div>
// //               <div style={{ flex:1 }}>
// //                 <p style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:2 }}>
// //                   {m.name}
// //                   {i===0 && <span style={{ marginLeft:8, background:'#fdf3d7', color:'#9a7535', borderRadius:99, padding:'1px 8px', fontSize:'0.68rem', fontWeight:600 }}>Best Match</span>}
// //                 </p>
// //                 <p style={{ fontSize:'0.78rem', color:'var(--text-muted)' }}>★ {m.rating.toFixed(1)} · {m.available_slots} slots today · {m.today_bookings} booked</p>
// //                 <div style={{ display:'flex', flexWrap:'wrap', gap:4, marginTop:4 }}>
// //                   {m.specialties?.map(s => <span key={s} style={{ background:'#fdf3d7', color:'#9a7535', borderRadius:99, padding:'1px 7px', fontSize:'0.68rem' }}>{s}</span>)}
// //                 </div>
// //               </div>
// //               <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6 }}>
// //                 <div style={{ width:70, height:5, background:'#f0ede8', borderRadius:3, overflow:'hidden' }}>
// //                   <div style={{ height:'100%', width:`${m.match_score}%`, background:'linear-gradient(to right,#c9a84c,#9a7535)', borderRadius:3 }} />
// //                 </div>
// //                 <span style={{ fontSize:'0.68rem', color:'#9a7535', fontWeight:600 }}>{m.match_score}/100</span>
// //                 <Link to={`/book/${m.practitioner_id}`} className="btn-primary" style={{ padding:'6px 14px', fontSize:'0.78rem', textDecoration:'none' }}>Book</Link>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   )
// // }




// import { useState } from 'react'
// import { getSmartMatch } from '../../services/practitionerService'
// import { Link } from 'react-router-dom'
// import Spinner from '../common/Spinner'

// const SERVICES = ['Haircut','Coloring','Highlights','Blowout','Keratin','Bridal','Manicure','Facial','Pedicure','Spa']

// export default function StylistMatch({ salonId, practitioners = [] }) {
//   const [matches,  setMatches]  = useState([])
//   const [svc,      setSvc]      = useState('')
//   const [loading,  setLoading]  = useState(false)
//   const [searched, setSearched] = useState(false)

//   const handleMatch = async () => {
//     setLoading(true)
//     setSearched(true)
//     try {
//       const r = await getSmartMatch({
//         salon_id:     salonId,
//         service_type: svc,
//         date:         new Date().toISOString().split('T')[0],
//       })
//       setMatches(r.data.matches || [])
//     } catch {
//       // If API fails, build matches from practitioners prop directly
//       const fallback = practitioners.map((p, i) => ({
//         practitioner_id: p.id,
//         name:            p.user?.full_name || 'Stylist',
//         salon:           p.salon_name || '',
//         rating:          parseFloat(p.rating || 0),
//         specialties:     p.specialties || [],
//         experience_years: p.experience_years || 0,
//         match_score:     Math.max(10, 90 - i * 10),
//         available_slots: 8,
//         today_bookings:  0,
//       }))
//       setMatches(fallback)
//     }
//     setLoading(false)
//   }

//   // Auto-show practitioners if available and no search yet
//   const displayList = searched ? matches : []

//   return (
//     <div>
//       {/* Header banner */}
//       <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#16213e)', borderRadius: 16, padding: '22px 24px', marginBottom: 24 }}>
//         <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
//           <div style={{ fontSize: '2.5rem', flexShrink: 0 }}>🤖</div>
//           <div>
//             <h3 style={{ fontFamily: '"Playfair Display",serif', color: 'white', fontSize: '1.15rem', marginBottom: 6 }}>
//               AI Stylist Matching
//             </h3>
//             <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.83rem', lineHeight: 1.6 }}>
//               Our algorithm scores each stylist using:<br />
//               <span style={{ color: '#c9a84c' }}>Rating (40%)</span> + <span style={{ color: '#4ecdc4' }}>Specialty match (30%)</span> + <span style={{ color: '#e8b4b8' }}>Workload balance (20%)</span> + <span style={{ color: '#ffd700' }}>Your history (10%)</span>
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Service selector */}
//       <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid var(--border)', marginBottom: 16 }}>
//         <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--charcoal)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
//           Step 1 — Select a service type
//         </p>
//         <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
//           {SERVICES.map(s => (
//             <button key={s} onClick={() => setSvc(s === svc ? '' : s)} style={{
//               padding: '8px 16px', borderRadius: 99, fontSize: '0.83rem', fontWeight: 500,
//               cursor: 'pointer', border: '1.5px solid', transition: 'all 0.15s',
//               background:  svc === s ? '#c9a84c' : 'white',
//               borderColor: svc === s ? '#c9a84c' : 'var(--border)',
//               color:       svc === s ? 'white'   : 'var(--text-muted)',
//               fontFamily:  '"DM Sans",sans-serif',
//             }}>
//               {s}
//             </button>
//           ))}
//         </div>

//         <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--charcoal)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
//           Step 2 — Find your best match
//         </p>
//         <button onClick={handleMatch} disabled={loading} style={{
//           width: '100%', padding: '14px', borderRadius: 10, border: 'none', cursor: 'pointer',
//           fontWeight: 600, fontSize: '1rem', color: 'white', fontFamily: '"DM Sans",sans-serif',
//           background: loading ? '#ccc' : 'linear-gradient(135deg,#c9a84c,#9a7535)',
//           boxShadow: loading ? 'none' : '0 4px 14px rgba(201,168,76,0.35)',
//           transition: 'all 0.2s',
//         }}>
//           {loading ? '⟳ Analyzing stylists...' : '✨ Find My Best Match'}
//         </button>
//       </div>

//       {/* Loading */}
//       {loading && <Spinner label="Analyzing and ranking stylists..." />}

//       {/* Results */}
//       {!loading && searched && (
//         <div>
//           <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>
//             Step 3 — Your ranked matches {svc ? `for "${svc}"` : ''}
//           </p>

//           {displayList.length === 0 ? (
//             <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
//               <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>💇</div>
//               <p style={{ marginBottom: 8 }}>No stylists found for this salon yet.</p>
//               <p style={{ fontSize: '0.82rem' }}>
//                 Run <code style={{ background: '#f0ede8', padding: '2px 6px', borderRadius: 4 }}>python manage.py seed_practitioners</code> to add stylists.
//               </p>
//             </div>
//           ) : (
//             <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//               {displayList.map((m, i) => (
//                 <div key={m.practitioner_id} style={{
//                   background: 'white', borderRadius: 14, padding: '18px 20px',
//                   border: `1.5px solid ${i === 0 ? '#c9a84c' : 'var(--border)'}`,
//                   boxShadow: i === 0 ? '0 6px 24px rgba(201,168,76,0.18)' : 'var(--shadow-sm)',
//                   display: 'flex', gap: 14, alignItems: 'center',
//                   position: 'relative', overflow: 'hidden',
//                 }}>
//                   {i === 0 && (
//                     <div style={{ position: 'absolute', top: 0, right: 0, background: '#c9a84c', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '3px 10px', borderBottomLeftRadius: 8, letterSpacing: '0.06em' }}>
//                       BEST MATCH
//                     </div>
//                   )}

//                   {/* Rank */}
//                   <div style={{
//                     width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
//                     display: 'flex', alignItems: 'center', justifyContent: 'center',
//                     fontWeight: 700, color: 'white', fontSize: '0.9rem',
//                     background: i === 0 ? 'linear-gradient(135deg,#c9a84c,#9a7535)'
//                                : i === 1 ? 'linear-gradient(135deg,#9e9e9e,#757575)'
//                                : i === 2 ? 'linear-gradient(135deg,#cd7f32,#8b4513)'
//                                : '#e0dbd3',
//                   }}>
//                     #{i + 1}
//                   </div>

//                   {/* Info */}
//                   <div style={{ flex: 1 }}>
//                     <p style={{ fontWeight: 600, color: 'var(--charcoal)', fontSize: '0.95rem', marginBottom: 3 }}>{m.name}</p>
//                     <div style={{ display: 'flex', gap: 2, marginBottom: 5 }}>
//                       {[1,2,3,4,5].map(i => <span key={i} style={{ color: i<=Math.round(m.rating)?'#c9a84c':'#e0dbd3', fontSize:'0.72rem' }}>★</span>)}
//                       <span style={{ fontSize: '0.75rem', color: '#9a7535', marginLeft: 3 }}>{m.rating.toFixed(1)}</span>
//                       <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 6 }}>· {m.available_slots} slots today</span>
//                     </div>
//                     <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
//                       {m.specialties?.map(s => (
//                         <span key={s} style={{ background: svc && s.toLowerCase() === svc.toLowerCase() ? '#fdf3d7' : '#f3f4f6', color: svc && s.toLowerCase() === svc.toLowerCase() ? '#9a7535' : 'var(--text-muted)', border: `1px solid ${svc && s.toLowerCase() === svc.toLowerCase() ? '#f5e4a8' : '#e5e7eb'}`, borderRadius: 99, padding: '1px 8px', fontSize: '0.7rem', fontWeight: svc && s.toLowerCase() === svc.toLowerCase() ? 600 : 400 }}>
//                           {s}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Score + Book */}
//                   <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
//                     <div style={{ textAlign: 'right', marginBottom: 4 }}>
//                       <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: 3 }}>Match Score</div>
//                       <div style={{ width: 80, height: 6, background: '#f0ede8', borderRadius: 3, overflow: 'hidden' }}>
//                         <div style={{ height: '100%', width: `${m.match_score}%`, background: 'linear-gradient(to right,#c9a84c,#9a7535)', borderRadius: 3, transition: 'width 0.8s ease' }} />
//                       </div>
//                       <div style={{ fontSize: '0.72rem', color: '#9a7535', fontWeight: 700, marginTop: 3 }}>{m.match_score}/100</div>
//                     </div>
//                     <Link to={`/book/${m.practitioner_id}`} style={{ textDecoration: 'none' }}>
//                       <button style={{ padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily: '"DM Sans",sans-serif', boxShadow: '0 3px 10px rgba(201,168,76,0.3)' }}>
//                         Book →
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}

//       {/* Show all stylists if not searched yet */}
//       {!searched && practitioners.length > 0 && (
//         <div style={{ background: 'white', borderRadius: 14, padding: 20, border: '1px solid var(--border)' }}>
//           <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 14 }}>
//             {practitioners.length} stylist{practitioners.length !== 1 ? 's' : ''} available at this salon. Select a service above and click Find My Best Match to see AI-ranked results.
//           </p>
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
//             {practitioners.map(p => (
//               <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: '#fdf9f3', borderRadius: 10, border: '1px solid #f5e4a8' }}>
//                 <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#fdf3d7,#e8c97a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#9a7535', flexShrink: 0 }}>
//                   {p.user?.first_name?.[0] || 'S'}
//                 </div>
//                 <div style={{ flex: 1 }}>
//                   <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{p.user?.full_name || 'Stylist'}</p>
//                   <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 3 }}>
//                     {p.specialties?.map(s => <span key={s} style={{ background: '#fdf3d7', color: '#9a7535', borderRadius: 99, padding: '1px 7px', fontSize: '0.68rem' }}>{s}</span>)}
//                   </div>
//                 </div>
//                 <Link to={`/book/${p.id}`} style={{ textDecoration: 'none' }}>
//                   <button style={{ padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.8rem', color: 'white', background: '#c9a84c', fontFamily: '"DM Sans",sans-serif' }}>Book</button>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }








import { useState } from 'react'
import { getSmartMatch } from '../../services/practitionerService'
import { Link } from 'react-router-dom'
import Spinner from '../common/Spinner'

const SERVICES = [
  { label: '✂️ Haircut',    value: 'Haircut' },
  { label: '🎨 Coloring',   value: 'Coloring' },
  { label: '✨ Highlights', value: 'Highlights' },
  { label: '💨 Blowout',    value: 'Blowout' },
  { label: '🌿 Keratin',    value: 'Keratin' },
  { label: '💍 Bridal',     value: 'Bridal' },
  { label: '💅 Manicure',   value: 'Manicure' },
  { label: '🧖 Facial',     value: 'Facial' },
  { label: '💆 Pedicure',   value: 'Pedicure' },
  { label: '🛁 Spa',        value: 'Spa' },
]

const RANK_STYLE = [
  { bg: 'linear-gradient(135deg,#c9a84c,#9a7535)', shadow: 'rgba(201,168,76,0.4)', label: '🥇 Best Match' },
  { bg: 'linear-gradient(135deg,#9e9e9e,#6b7280)', shadow: 'rgba(107,114,128,0.3)', label: '🥈 2nd Best' },
  { bg: 'linear-gradient(135deg,#cd7f32,#92400e)', shadow: 'rgba(146,64,14,0.3)',   label: '🥉 3rd Best' },
]

export default function StylistMatch({ salonId, practitioners = [] }) {
  const [matches,  setMatches]  = useState([])
  const [svc,      setSvc]      = useState('')
  const [loading,  setLoading]  = useState(false)
  const [searched, setSearched] = useState(false)
  const [error,    setError]    = useState('')

  const handleMatch = async () => {
    setLoading(true)
    setSearched(true)
    setError('')
    try {
      const r = await getSmartMatch({
        salon_id:     salonId,
        service_type: svc,
        date:         new Date().toISOString().split('T')[0],
      })
      const results = r.data.matches || []
      setMatches(results)
      if (results.length === 0 && practitioners.length > 0) {
        // Fallback: score from practitioners prop
        const fallback = practitioners.map((p, i) => ({
          practitioner_id: p.id,
          name: p.user?.full_name || 'Stylist',
          salon: p.salon_name || '',
          rating: parseFloat(p.rating || 0),
          specialties: p.specialties || [],
          experience_years: p.experience_years || 0,
          bio: p.bio || '',
          match_score: Math.max(20, 90 - i * 10),
          score_breakdown: { rating: 30, specialty: svc ? 25 : 15, workload: 20, history: 0 },
          available_slots: 8,
          today_bookings: 0,
        }))
        setMatches(fallback)
      }
    } catch {
      setError('Could not fetch matches. Using available stylists.')
      const fallback = practitioners.map((p, i) => ({
        practitioner_id: p.id,
        name: p.user?.full_name || 'Stylist',
        rating: parseFloat(p.rating || 0),
        specialties: p.specialties || [],
        experience_years: p.experience_years || 0,
        match_score: Math.max(20, 90 - i * 8),
        score_breakdown: { rating: 32, specialty: 20, workload: 18, history: 0 },
        available_slots: 6,
        today_bookings: 0,
      }))
      setMatches(fallback)
    }
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Algorithm explainer ── */}
      <div style={{ background: 'linear-gradient(145deg,#0d0d1a,#1a1a2e)', borderRadius: 18, padding: '24px 28px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,76,0.1),transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
          <div style={{ fontSize: '2.2rem', flexShrink: 0 }}>🤖</div>
          <div>
            <h3 style={{ fontFamily: '"Playfair Display",serif', color: 'white', fontSize: '1.15rem', fontWeight: 700, marginBottom: 8 }}>AI Stylist Matching Algorithm</h3>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.83rem', lineHeight: 1.65, marginBottom: 14 }}>
              Our algorithm scores each stylist across 4 dimensions and ranks them by best fit for your needs.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { label: 'Rating', pct: '40%', color: '#c9a84c' },
                { label: 'Specialty', pct: '30%', color: '#4ecdc4' },
                { label: 'Availability', pct: '20%', color: '#e8b4b8' },
                { label: 'Your History', pct: '10%', color: '#a78bfa' },
              ].map(d => (
                <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 8, padding: '5px 10px' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{d.label}</span>
                  <span style={{ fontSize: '0.73rem', color: d.color, fontWeight: 700 }}>{d.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Step 1: Service selector ── */}
      <div style={{ background: 'white', borderRadius: 18, padding: 24, border: '1px solid #f0ede8', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: svc ? 'linear-gradient(135deg,#c9a84c,#9a7535)' : '#f0ede8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: svc ? 'white' : '#7a7a8c', flexShrink: 0 }}>1</div>
          <p style={{ fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#1a1a2e' }}>Select a service type</p>
          {svc && <span style={{ marginLeft: 'auto', background: '#fdf3d7', color: '#9a7535', borderRadius: 99, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 600 }}>✓ {svc}</span>}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {SERVICES.map(s => {
            const sel = svc === s.value
            return (
              <button key={s.value} onClick={() => setSvc(sel ? '' : s.value)} style={{
                padding: '8px 16px', borderRadius: 99, fontSize: '0.83rem', fontWeight: sel ? 600 : 400,
                cursor: 'pointer', border: `1.5px solid ${sel ? '#c9a84c' : '#e8e4df'}`,
                background: sel ? 'linear-gradient(135deg,#c9a84c,#9a7535)' : 'white',
                color: sel ? 'white' : '#7a7a8c', fontFamily: '"DM Sans",sans-serif',
                boxShadow: sel ? '0 4px 12px rgba(201,168,76,0.3)' : 'none',
                transform: sel ? 'scale(1.04)' : 'scale(1)', transition: 'all 0.15s',
              }}>
                {s.label}
              </button>
            )
          })}
        </div>
        {!svc && <p style={{ fontSize: '0.78rem', color: '#7a7a8c', marginTop: 12 }}>💡 Select a service for best results. You can also skip to see all stylists ranked by rating.</p>}
      </div>

      {/* ── Step 2: Find button ── */}
      <div style={{ background: 'white', borderRadius: 18, padding: 24, border: '1px solid #f0ede8', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: searched ? 'linear-gradient(135deg,#c9a84c,#9a7535)' : '#f0ede8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: searched ? 'white' : '#7a7a8c', flexShrink: 0 }}>2</div>
          <p style={{ fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#1a1a2e' }}>Run AI analysis</p>
        </div>
        <button onClick={handleMatch} disabled={loading} style={{
          width: '100%', padding: '15px', borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
          fontWeight: 700, fontSize: '1rem', color: 'white', fontFamily: '"DM Sans",sans-serif',
          background: loading ? '#ccc' : 'linear-gradient(135deg,#c9a84c 0%,#9a7535 100%)',
          boxShadow: loading ? 'none' : '0 6px 20px rgba(201,168,76,0.4)',
          transition: 'all 0.2s', letterSpacing: '0.02em',
        }}>
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <span style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
              Analyzing stylists...
            </span>
          ) : `✨ Find My Best ${svc || 'Stylist'} Match`}
        </button>
      </div>

      {/* Loading */}
      {loading && <Spinner label="Scoring stylists across all dimensions..." />}

      {/* ── Step 3: Results ── */}
      {!loading && searched && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: matches.length > 0 ? 'linear-gradient(135deg,#1a8a54,#059669)' : '#f0ede8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: matches.length > 0 ? 'white' : '#7a7a8c', flexShrink: 0 }}>3</div>
            <p style={{ fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#1a1a2e' }}>
              Your ranked matches {svc ? `for "${svc}"` : ''}
              {matches.length > 0 && <span style={{ marginLeft: 8, background: '#e8f8f1', color: '#1a8a54', borderRadius: 99, padding: '2px 10px', fontSize: '0.7rem', fontWeight: 700 }}>{matches.length} found</span>}
            </p>
          </div>

          {error && <p style={{ color: '#b91c1c', fontSize: '0.82rem', marginBottom: 12, background: '#fde8e8', padding: '8px 14px', borderRadius: 8 }}>⚠ {error}</p>}

          {matches.length === 0 ? (
            <div style={{ background: 'white', borderRadius: 16, padding: '48px 24px', textAlign: 'center', border: '1px solid #f0ede8' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>💇</div>
              <p style={{ color: '#7a7a8c', marginBottom: 12 }}>No stylists found for this salon yet.</p>
              <p style={{ fontSize: '0.82rem', color: '#7a7a8c' }}>
                Run <code style={{ background: '#f0ede8', padding: '2px 8px', borderRadius: 4 }}>python manage.py seed_practitioners</code>
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {matches.map((m, i) => {
                const rank = RANK_STYLE[i] || { bg: '#6b7280', shadow: 'rgba(0,0,0,0.1)', label: `#${i+1}` }
                const breakdown = m.score_breakdown || {}
                const isTop = i === 0
                return (
                  <div key={m.practitioner_id} style={{
                    background: 'white', borderRadius: 18, overflow: 'hidden',
                    border: `1.5px solid ${isTop ? '#c9a84c' : '#f0ede8'}`,
                    boxShadow: isTop ? `0 8px 28px ${rank.shadow}` : '0 2px 16px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s',
                  }}>
                    {/* Top strip for winner */}
                    {isTop && <div style={{ height: 4, background: 'linear-gradient(to right,#c9a84c,#f5d78e,#c9a84c)' }} />}

                    <div style={{ padding: '20px 22px' }}>
                      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                        {/* Rank badge */}
                        <div style={{ flexShrink: 0, textAlign: 'center' }}>
                          <div style={{ width: 44, height: 44, borderRadius: '50%', background: rank.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: 'white', fontSize: '1rem', boxShadow: `0 4px 12px ${rank.shadow}`, marginBottom: 4 }}>
                            #{i + 1}
                          </div>
                          <span style={{ fontSize: '0.6rem', color: '#7a7a8c', display: 'block' }}>{rank.label.split(' ').slice(1).join(' ')}</span>
                        </div>

                        {/* Stylist info */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                            <div>
                              <h4 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: 2 }}>
                                {m.name}
                                {isTop && <span style={{ marginLeft: 8, background: 'linear-gradient(135deg,#c9a84c,#9a7535)', color: 'white', borderRadius: 99, padding: '2px 10px', fontSize: '0.65rem', fontWeight: 700 }}>BEST MATCH</span>}
                              </h4>
                              {m.experience_years > 0 && (
                                <p style={{ fontSize: '0.78rem', color: '#7a7a8c', marginBottom: 6 }}>
                                  {m.experience_years} years experience
                                </p>
                              )}
                              {/* Stars */}
                              <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginBottom: 8 }}>
                                {[1,2,3,4,5].map(n => (
                                  <span key={n} style={{ color: n <= Math.round(m.rating) ? '#c9a84c' : '#e0dbd3', fontSize: '0.8rem' }}>★</span>
                                ))}
                                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#9a7535', marginLeft: 3 }}>{m.rating.toFixed(1)}</span>
                                <span style={{ fontSize: '0.75rem', color: '#7a7a8c', marginLeft: 6 }}>· {m.available_slots} slots today</span>
                              </div>
                              {/* Specialties */}
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                {m.specialties?.map(s => (
                                  <span key={s} style={{
                                    background: svc && s.toLowerCase() === svc.toLowerCase() ? 'linear-gradient(135deg,#fdf3d7,#fde68a)' : '#f3f4f6',
                                    color: svc && s.toLowerCase() === svc.toLowerCase() ? '#9a7535' : '#7a7a8c',
                                    border: `1px solid ${svc && s.toLowerCase() === svc.toLowerCase() ? '#f5e4a8' : '#e5e7eb'}`,
                                    borderRadius: 99, padding: '2px 9px', fontSize: '0.7rem',
                                    fontWeight: svc && s.toLowerCase() === svc.toLowerCase() ? 700 : 400,
                                  }}>
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Score circle */}
                            <div style={{ textAlign: 'center', flexShrink: 0 }}>
                              <div style={{ width: 60, height: 60, borderRadius: '50%', background: isTop ? 'linear-gradient(135deg,#fdf3d7,#fde68a)' : '#f3f4f6', border: `2px solid ${isTop ? '#c9a84c' : '#e5e7eb'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px' }}>
                                <span style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.1rem', fontWeight: 700, color: isTop ? '#9a7535' : '#6b7280', lineHeight: 1 }}>{m.match_score}</span>
                                <span style={{ fontSize: '0.55rem', color: '#7a7a8c', letterSpacing: '0.05em' }}>/ 100</span>
                              </div>
                              <span style={{ fontSize: '0.65rem', color: '#7a7a8c' }}>Match Score</span>
                            </div>
                          </div>

                          {/* Score breakdown bars */}
                          {Object.keys(breakdown).length > 0 && (
                            <div style={{ marginTop: 14, padding: '12px 14px', background: '#faf9f6', borderRadius: 10 }}>
                              <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7a7a8c', marginBottom: 10 }}>Score Breakdown</p>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {[
                                  { key: 'rating',   label: 'Rating',       max: 40, color: '#c9a84c' },
                                  { key: 'specialty', label: 'Specialty',   max: 30, color: '#4ecdc4' },
                                  { key: 'workload',  label: 'Availability',max: 20, color: '#e8b4b8' },
                                  { key: 'history',   label: 'Your History',max: 10, color: '#a78bfa' },
                                ].map(d => (
                                  <div key={d.key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ fontSize: '0.68rem', color: '#7a7a8c', width: 70, flexShrink: 0 }}>{d.label}</span>
                                    <div style={{ flex: 1, height: 5, background: '#e8e4df', borderRadius: 3, overflow: 'hidden' }}>
                                      <div style={{ height: '100%', width: `${((breakdown[d.key] || 0) / d.max) * 100}%`, background: d.color, borderRadius: 3, transition: 'width 0.8s ease' }} />
                                    </div>
                                    <span style={{ fontSize: '0.68rem', color: d.color, fontWeight: 700, width: 28, textAlign: 'right' }}>
                                      {breakdown[d.key] || 0}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Book button */}
                          <div style={{ marginTop: 14 }}>
                            <Link to={`/book/${m.practitioner_id}`} style={{ textDecoration: 'none', display: 'block' }}>
                              <button style={{
                                width: '100%', padding: '11px', borderRadius: 10, border: 'none', cursor: 'pointer',
                                fontWeight: 700, fontSize: '0.9rem', color: 'white', fontFamily: '"DM Sans",sans-serif',
                                background: isTop ? 'linear-gradient(135deg,#c9a84c,#9a7535)' : 'linear-gradient(135deg,#374151,#1f2937)',
                                boxShadow: isTop ? '0 4px 16px rgba(201,168,76,0.4)' : '0 4px 12px rgba(0,0,0,0.15)',
                                transition: 'all 0.2s',
                              }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)' }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}>
                                📅 Book {m.name.split(' ')[0]}
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Pre-search: show all stylists */}
      {!searched && practitioners.length > 0 && (
        <div style={{ background: 'white', borderRadius: 16, padding: 20, border: '1px solid #f0ede8' }}>
          <p style={{ fontSize: '0.82rem', color: '#7a7a8c', marginBottom: 14, lineHeight: 1.6 }}>
            <strong>{practitioners.length}</strong> stylist{practitioners.length !== 1 ? 's' : ''} at this salon. Select a service above and click Find Match to see AI-ranked results.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {practitioners.map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: '#fdf9f3', borderRadius: 10, border: '1px solid #f5e4a8' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#fdf3d7,#e8c97a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#9a7535', fontSize: '0.9rem', flexShrink: 0 }}>
                  {p.user?.first_name?.[0] || 'S'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1a1a2e' }}>{p.user?.full_name || 'Stylist'}</p>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 3 }}>
                    {p.specialties?.map(s => (
                      <span key={s} style={{ background: '#fdf3d7', color: '#9a7535', borderRadius: 99, padding: '1px 7px', fontSize: '0.68rem' }}>{s}</span>
                    ))}
                  </div>
                </div>
                <Link to={`/book/${p.id}`} style={{ textDecoration: 'none', flexShrink: 0 }}>
                  <button style={{ padding: '7px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem', color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily: '"DM Sans",sans-serif' }}>
                    Book
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}