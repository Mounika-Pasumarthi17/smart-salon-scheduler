// // // import { useState, useEffect } from 'react'
// // // import { useParams } from 'react-router-dom'
// // // import { getSalon } from '../services/salonService'
// // // import PractitionerCard from '../components/booking/PractitionerCard'
// // // import ReviewList from '../components/salon/ReviewList'
// // // import Spinner from '../components/common/Spinner'

// // // export default function SalonDetail() {
// // //   const { id }               = useParams()
// // //   const [salon,   setSalon]  = useState(null)
// // //   const [loading, setLoading] = useState(true)
// // //   const [tab,     setTab]    = useState('practitioners')

// // //   useEffect(() => {
// // //     getSalon(id)
// // //       .then(res => setSalon(res.data))
// // //       .finally(() => setLoading(false))
// // //   }, [id])

// // //   if (loading) return <Spinner />
// // //   if (!salon)  return <p className="text-center py-20 text-gray-500">Salon not found.</p>

// // //   return (
// // //     <div className="max-w-5xl mx-auto px-4 py-10">
// // //       {salon.photo_url && (
// // //         <img src={salon.photo_url} alt={salon.name}
// // //           className="w-full h-56 object-cover rounded-2xl mb-6" />
// // //       )}
// // //       <div className="flex items-start justify-between mb-4">
// // //         <div>
// // //           <h1 className="text-3xl font-bold text-gray-900">{salon.name}</h1>
// // //           <p className="text-gray-500 mt-1">{salon.address}</p>
// // //         </div>
// // //         <div className="flex items-center gap-1 bg-yellow-50 px-3 py-2 rounded-lg">
// // //           <span className="text-yellow-400 text-lg">★</span>
// // //           <span className="font-semibold">{parseFloat(salon.rating).toFixed(1)}</span>
// // //           <span className="text-gray-400 text-sm">({salon.total_ratings})</span>
// // //         </div>
// // //       </div>

// // //       <div className="flex gap-4 border-b mb-6">
// // //         {['practitioners', 'reviews'].map(t => (
// // //           <button key={t} onClick={() => setTab(t)}
// // //             className={`pb-3 text-sm font-medium capitalize border-b-2 transition-colors
// // //               ${tab === t ? 'border-purple-600 text-purple-600' : 'border-transparent text-gray-500'}`}>
// // //             {t}
// // //           </button>
// // //         ))}
// // //       </div>

// // //       {tab === 'practitioners' && (
// // //         <div className="grid sm:grid-cols-2 gap-4">
// // //           {salon.practitioners?.map(p => <PractitionerCard key={p.id} practitioner={p} />) ||
// // //             <p className="text-gray-500 text-sm">No practitioners listed.</p>}
// // //         </div>
// // //       )}
// // //       {tab === 'reviews' && <ReviewList reviews={salon.reviews} />}
// // //     </div>
// // //   )
// // // }

// // import { useState, useEffect } from 'react'
// // import { useParams, useNavigate } from 'react-router-dom'
// // import { getSalon } from '../services/salonService'
// // import { getPractitioners } from '../services/practitionerService'
// // import PractitionerCard from '../components/booking/PractitionerCard'
// // import ReviewList from '../components/salon/ReviewList'
// // import SalonMap from '../components/salon/SalonMap'
// // import StylistMatch from '../components/ai/StylistMatch'
// // import Spinner from '../components/common/Spinner'

// // const TABS = ['Overview', 'Stylists', 'Reviews', 'AI Match', 'Map']

// // export default function SalonDetail() {
// //   const { id }                   = useParams()
// //   const navigate                 = useNavigate()
// //   const [salon,       setSalon]  = useState(null)
// //   const [practitioners, setPractitioners] = useState([])
// //   const [loading,     setLoading] = useState(true)
// //   const [tab,         setTab]    = useState('Overview')

// //   useEffect(() => {
// //     Promise.all([
// //       getSalon(id),
// //       getPractitioners(id),
// //     ]).then(([sRes, pRes]) => {
// //       setSalon(sRes.data)
// //       setPractitioners(pRes.data.results || pRes.data)
// //     }).catch(console.error)
// //       .finally(() => setLoading(false))
// //   }, [id])

// //   if (loading) return <Spinner label="Loading salon details..." />
// //   if (!salon)  return (
// //     <div style={{ textAlign: 'center', padding: 80 }}>
// //       <p style={{ color: 'var(--text-muted)' }}>Salon not found.</p>
// //       <button onClick={() => navigate('/salons')} className="btn-primary" style={{ marginTop: 16 }}>
// //         ← Back to Salons
// //       </button>
// //     </div>
// //   )

// //   const rating = parseFloat(salon.rating || 0)
// //   const stars  = Math.round(rating)

// //   return (
// //     <div style={{ background: 'var(--soft-white)', minHeight: '100vh' }}>

// //       {/* ── Hero banner ── */}
// //       <div style={{ position: 'relative', height: 300, overflow: 'hidden' }}>
// //         {salon.photo_url ? (
// //           <img src={salon.photo_url} alt={salon.name}
// //             style={{ width: '100%', height: '100%', objectFit: 'cover' }}
// //             onError={e => e.target.style.display = 'none'} />
// //         ) : (
// //           <div style={{ width: '100%', height: '100%',
// //                         background: 'linear-gradient(160deg,#1a1a2e,#0f3460)',
// //                         display: 'flex', alignItems: 'center', justifyContent: 'center',
// //                         fontSize: '5rem', opacity: 0.4 }}>✂️</div>
// //         )}
// //         <div style={{
// //           position: 'absolute', inset: 0,
// //           background: 'linear-gradient(to top, rgba(26,26,46,0.85) 0%, transparent 60%)',
// //         }} />
// //         <button onClick={() => navigate('/salons')} style={{
// //           position: 'absolute', top: 20, left: 20, background: 'rgba(0,0,0,0.4)',
// //           backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)',
// //           color: 'white', borderRadius: 10, padding: '8px 16px',
// //           cursor: 'pointer', fontSize: '0.85rem', fontFamily: '"DM Sans",sans-serif',
// //         }}>
// //           ← Back
// //         </button>
// //         <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24 }}>
// //           <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.6rem,4vw,2.4rem)',
// //                        fontWeight: 700, color: 'white', marginBottom: 8 }}>
// //             {salon.name}
// //           </h1>
// //           <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
// //             <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>
// //               📍 {salon.address}
// //             </span>
// //             {salon.phone && (
// //               <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>
// //                 📞 {salon.phone}
// //               </span>
// //             )}
// //             <div style={{ display: 'flex', alignItems: 'center', gap: 6,
// //                           background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)',
// //                           borderRadius: 99, padding: '4px 12px' }}>
// //               <div style={{ display: 'flex', gap: 1 }}>
// //                 {[1,2,3,4,5].map(i => (
// //                   <span key={i} style={{ color: i <= stars ? '#c9a84c' : 'rgba(255,255,255,0.3)',
// //                                          fontSize: '0.85rem' }}>★</span>
// //                 ))}
// //               </div>
// //               <span style={{ color: 'white', fontSize: '0.85rem', fontWeight: 600 }}>
// //                 {rating.toFixed(1)}
// //               </span>
// //               <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
// //                 ({salon.total_ratings || 0} reviews)
// //               </span>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* ── Tabs ── */}
// //       <div style={{ background: 'white', borderBottom: '1px solid var(--border)', position: 'sticky', top: 68, zIndex: 10 }}>
// //         <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px',
// //                       display: 'flex', gap: 0, overflowX: 'auto' }}>
// //           {TABS.map(t => (
// //             <button key={t} onClick={() => setTab(t)} style={{
// //               padding: '16px 20px', border: 'none', background: 'none', cursor: 'pointer',
// //               fontSize: '0.875rem', fontWeight: tab === t ? 600 : 400,
// //               color: tab === t ? '#c9a84c' : 'var(--text-muted)',
// //               borderBottom: `2px solid ${tab === t ? '#c9a84c' : 'transparent'}`,
// //               whiteSpace: 'nowrap', transition: 'all 0.15s',
// //               fontFamily: '"DM Sans",sans-serif',
// //             }}>
// //               {t}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       {/* ── Content ── */}
// //       <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 24px' }}>
// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28, alignItems: 'start' }}>

// //           {/* Main panel */}
// //           <div>
// //             {tab === 'Overview' && <OverviewTab salon={salon} practitioners={practitioners} />}
// //             {tab === 'Stylists' && <StylistsTab practitioners={practitioners} />}
// //             {tab === 'Reviews'  && <ReviewsTab reviews={salon.reviews || []} />}
// //             {tab === 'AI Match' && <StylistMatch salonId={salon.id} />}
// //             {tab === 'Map'      && (
// //               <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
// //                 <SalonMap salons={[salon]} center={[parseFloat(salon.latitude||17.13), parseFloat(salon.longitude||80.35)]} zoom={15} />
// //               </div>
// //             )}
// //           </div>

// //           {/* Sidebar */}
// //           <SalonSidebar salon={salon} practitioners={practitioners} />
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // /* ── Overview tab ── */
// // function OverviewTab({ salon, practitioners }) {
// //   const hours = salon.opening_hours?.weekday_text || []
// //   return (
// //     <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

// //       {/* Quick info cards */}
// //       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 14 }}>
// //         {[
// //           { icon: '⭐', label: 'Rating',      val: `${parseFloat(salon.rating||0).toFixed(1)} / 5` },
// //           { icon: '💬', label: 'Reviews',     val: salon.total_ratings || 0 },
// //           { icon: '💇', label: 'Stylists',    val: practitioners.length },
// //           { icon: '📍', label: 'Location',    val: 'View on Map' },
// //         ].map(c => (
// //           <div key={c.label} style={{ background: 'white', borderRadius: 14, padding: '18px 16px',
// //                                       border: '1px solid var(--border)', textAlign: 'center' }}>
// //             <div style={{ fontSize: '1.4rem', marginBottom: 6 }}>{c.icon}</div>
// //             <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.1rem',
// //                           fontWeight: 600, color: 'var(--charcoal)' }}>{c.val}</div>
// //             <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{c.label}</div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Opening hours */}
// //       {hours.length > 0 && (
// //         <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
// //           <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.1rem',
// //                        fontWeight: 600, marginBottom: 16 }}>Opening Hours</h3>
// //           <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
// //             {hours.map((h, i) => (
// //               <div key={i} style={{ display: 'flex', justifyContent: 'space-between',
// //                                     fontSize: '0.875rem', paddingBottom: 8,
// //                                     borderBottom: i < hours.length-1 ? '1px solid var(--border)' : 'none' }}>
// //                 <span style={{ fontWeight: 500 }}>{h.split(':')[0]}</span>
// //                 <span style={{ color: 'var(--text-muted)' }}>{h.split(': ')[1] || 'Closed'}</span>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}

// //       {/* Featured stylists preview */}
// //       {practitioners.length > 0 && (
// //         <div>
// //           <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.1rem',
// //                        fontWeight: 600, marginBottom: 16 }}>Featured Stylists</h3>
// //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 16 }}>
// //             {practitioners.slice(0, 4).map(p => <PractitionerCard key={p.id} practitioner={p} />)}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// // /* ── Stylists tab ── */
// // function StylistsTab({ practitioners }) {
// //   const [filter, setFilter] = useState('')
// //   const filtered = filter
// //     ? practitioners.filter(p =>
// //         p.specialties?.some(s => s.toLowerCase().includes(filter.toLowerCase())) ||
// //         p.user?.full_name?.toLowerCase().includes(filter.toLowerCase()))
// //     : practitioners

// //   return (
// //     <div>
// //       <div style={{ marginBottom: 20 }}>
// //         <input value={filter} onChange={e => setFilter(e.target.value)}
// //           placeholder="Filter by name or specialty..." className="input" />
// //       </div>
// //       {filtered.length ? (
// //         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 18 }}>
// //           {filtered.map(p => <PractitionerCard key={p.id} practitioner={p} />)}
// //         </div>
// //       ) : (
// //         <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
// //           No stylists match your search.
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// // /* ── Reviews tab ── */
// // function ReviewsTab({ reviews }) {
// //   const pos     = reviews.filter(r => r.sentiment === 'positive').length
// //   const neg     = reviews.filter(r => r.sentiment === 'negative').length
// //   const neutral = reviews.filter(r => r.sentiment === 'neutral').length
// //   const total   = reviews.length || 1
// //   const avgRating = reviews.length
// //     ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
// //     : 0

// //   return (
// //     <div>
// //       {reviews.length > 0 && (
// //         <div style={{ background: 'white', borderRadius: 16, padding: 24,
// //                       border: '1px solid var(--border)', marginBottom: 24 }}>
// //           <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 24, alignItems: 'center' }}>
// //             <div style={{ textAlign: 'center' }}>
// //               <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '3.5rem',
// //                             fontWeight: 700, color: '#c9a84c', lineHeight: 1 }}>{avgRating}</div>
// //               <div style={{ display: 'flex', gap: 2, justifyContent: 'center', margin: '6px 0' }}>
// //                 {[1,2,3,4,5].map(i => (
// //                   <span key={i} style={{ color: i <= Math.round(avgRating) ? '#c9a84c' : '#e0dbd3' }}>★</span>
// //                 ))}
// //               </div>
// //               <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{reviews.length} reviews</div>
// //             </div>
// //             <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
// //               {[
// //                 { label: 'Positive', count: pos,     color: '#1a8a54', bg: '#e8f8f1' },
// //                 { label: 'Neutral',  count: neutral,  color: '#6b7280', bg: '#f3f4f6' },
// //                 { label: 'Negative', count: neg,      color: '#b91c1c', bg: '#fde8e8' },
// //               ].map(s => (
// //                 <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
// //                   <span style={{ fontSize: '0.8rem', width: 60, color: s.color, fontWeight: 500 }}>{s.label}</span>
// //                   <div style={{ flex: 1, height: 8, background: '#f0ede8', borderRadius: 4, overflow: 'hidden' }}>
// //                     <div style={{ height: '100%', width: `${(s.count/total)*100}%`,
// //                                   background: s.color, borderRadius: 4, transition: 'width 0.6s ease' }} />
// //                   </div>
// //                   <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', width: 24 }}>{s.count}</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //       <ReviewList reviews={reviews} />
// //     </div>
// //   )
// // }

// // /* ── Sidebar ── */
// // function SalonSidebar({ salon, practitioners }) {
// //   return (
// //     <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

// //       {/* Book now CTA */}
// //       <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#16213e)',
// //                     borderRadius: 18, padding: 24, textAlign: 'center' }}>
// //         <div style={{ fontSize: '2rem', marginBottom: 10 }}>✂️</div>
// //         <h3 style={{ fontFamily: '"Playfair Display",serif', color: 'white',
// //                      fontSize: '1.1rem', marginBottom: 8 }}>Ready to book?</h3>
// //         <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginBottom: 18 }}>
// //           {practitioners.length} stylist{practitioners.length !== 1 ? 's' : ''} available
// //         </p>
// //         {practitioners[0] && (
// //           <a href={`/book/${practitioners[0].id}`} className="btn-primary"
// //             style={{ display: 'block', width: '100%', textDecoration: 'none',
// //                      textAlign: 'center', padding: '12px' }}>
// //             Book Appointment →
// //           </a>
// //         )}
// //       </div>

// //       {/* Contact info */}
// //       <div style={{ background: 'white', borderRadius: 16, padding: 20, border: '1px solid var(--border)' }}>
// //         <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 14, color: 'var(--charcoal)' }}>
// //           Contact & Info
// //         </h4>
// //         <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
// //           {salon.phone && (
// //             <a href={`tel:${salon.phone}`} style={{ display: 'flex', gap: 10, alignItems: 'center',
// //                                                      textDecoration: 'none', color: 'var(--charcoal)' }}>
// //               <span style={{ background: '#fdf3d7', padding: '6px 8px', borderRadius: 8, fontSize: '0.9rem' }}>📞</span>
// //               <span style={{ fontSize: '0.875rem' }}>{salon.phone}</span>
// //             </a>
// //           )}
// //           {salon.website && (
// //             <a href={salon.website} target="_blank" rel="noreferrer"
// //               style={{ display: 'flex', gap: 10, alignItems: 'center',
// //                        textDecoration: 'none', color: '#c9a84c' }}>
// //               <span style={{ background: '#fdf3d7', padding: '6px 8px', borderRadius: 8, fontSize: '0.9rem' }}>🌐</span>
// //               <span style={{ fontSize: '0.875rem' }}>Visit Website</span>
// //             </a>
// //           )}
// //           <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
// //             <span style={{ background: '#fdf3d7', padding: '6px 8px', borderRadius: 8, fontSize: '0.9rem', flexShrink: 0 }}>📍</span>
// //             <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
// //               {salon.address}
// //             </span>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Rating breakdown */}
// //       <div style={{ background: 'white', borderRadius: 16, padding: 20, border: '1px solid var(--border)' }}>
// //         <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
// //           <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '2.2rem',
// //                         fontWeight: 700, color: '#c9a84c' }}>
// //             {parseFloat(salon.rating||0).toFixed(1)}
// //           </div>
// //           <div>
// //             <div style={{ display: 'flex', gap: 2 }}>
// //               {[1,2,3,4,5].map(i => (
// //                 <span key={i} style={{ color: i <= Math.round(salon.rating||0) ? '#c9a84c' : '#e0dbd3' }}>★</span>
// //               ))}
// //             </div>
// //             <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
// //               {salon.total_ratings || 0} ratings
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }





// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { getSalon, addReview }       from '../services/salonService'
// import { getPractitioners }          from '../services/practitionerService'
// import PractitionerCard              from '../components/booking/PractitionerCard'
// import ReviewList                    from '../components/salon/ReviewList'
// import SalonMap                      from '../components/salon/SalonMap'
// import StylistMatch                  from '../components/ai/StylistMatch'
// import Spinner                       from '../components/common/Spinner'
// import { useAuth }                   from '../hooks/useAuth'

// const TABS = ['Overview','Stylists','Reviews','AI Match','Map']

// export default function SalonDetail({ onToast }) {
//   const { id }                          = useParams()
//   const navigate                        = useNavigate()
//   const { user }                        = useAuth()
//   const [salon,         setSalon]       = useState(null)
//   const [practitioners, setPractitioners] = useState([])
//   const [loading,       setLoading]     = useState(true)
//   const [tab,           setTab]         = useState('Overview')
//   const [showReviewForm, setShowReviewForm] = useState(false)
//   const [reviewForm,    setReviewForm]  = useState({ rating:5, text:'' })
//   const [submitting,    setSubmitting]  = useState(false)

//   useEffect(() => {
//     setLoading(true)
//     Promise.all([getSalon(id), getPractitioners(id)])
//       .then(([sr, pr]) => {
//         setSalon(sr.data)
//         setPractitioners(sr.data.practitioners || pr.data.results || pr.data)
//       })
//       .catch(() => onToast?.('Could not load salon', 'error'))
//       .finally(() => setLoading(false))
//   }, [id])

//   const handleReview = async () => {
//     if (!reviewForm.text.trim()) return onToast?.('Please write a review', 'warning')
//     setSubmitting(true)
//     try {
//       await addReview(id, reviewForm)
//       onToast?.('Review submitted!')
//       setShowReviewForm(false)
//       const r = await getSalon(id)
//       setSalon(r.data)
//     } catch { onToast?.('Login required to review', 'error') }
//     finally { setSubmitting(false) }
//   }

//   if (loading) return <Spinner label="Loading salon..." />
//   if (!salon)  return <div style={{ textAlign:'center', padding:80, color:'var(--text-muted)' }}>Salon not found. <button onClick={() => navigate('/salons')} className="btn-primary" style={{ marginLeft:12 }}>Back</button></div>

//   const rating = parseFloat(salon.rating || 0)

//   return (
//     <div style={{ background:'var(--soft-white)', minHeight:'100vh' }}>

//       {/* Hero */}
//       <div style={{ position:'relative', height:320, overflow:'hidden' }}>
//         <div style={{ width:'100%', height:'100%', background:'linear-gradient(160deg,#1a1a2e,#0f3460)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'6rem', opacity:0.3 }}>✂️</div>
//         <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(26,26,46,0.9) 0%,transparent 60%)' }} />
//         <button onClick={() => navigate('/salons')} style={{ position:'absolute', top:20, left:20, background:'rgba(0,0,0,0.4)', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,0.2)', color:'white', borderRadius:10, padding:'8px 16px', cursor:'pointer', fontSize:'0.85rem', fontFamily:'"DM Sans",sans-serif' }}>
//           ← Back
//         </button>
//         <div style={{ position:'absolute', bottom:24, left:28, right:28 }}>
//           <h1 style={{ fontFamily:'"Playfair Display",serif', fontSize:'clamp(1.6rem,4vw,2.6rem)', fontWeight:700, color:'white', marginBottom:10 }}>{salon.name}</h1>
//           <div style={{ display:'flex', gap:16, flexWrap:'wrap', alignItems:'center' }}>
//             {salon.address && <span style={{ color:'rgba(255,255,255,0.65)', fontSize:'0.875rem' }}>📍 {salon.address}</span>}
//             {salon.phone   && <a href={`tel:${salon.phone}`} style={{ color:'rgba(255,255,255,0.65)', fontSize:'0.875rem', textDecoration:'none' }}>📞 {salon.phone}</a>}
//             <div style={{ display:'flex', alignItems:'center', gap:6, background:'rgba(0,0,0,0.4)', backdropFilter:'blur(8px)', borderRadius:99, padding:'4px 14px' }}>
//               {[1,2,3,4,5].map(i => <span key={i} style={{ color: i<=Math.round(rating) ? '#c9a84c':'rgba(255,255,255,0.3)', fontSize:'0.85rem' }}>★</span>)}
//               <span style={{ color:'white', fontWeight:600, fontSize:'0.85rem', marginLeft:2 }}>{rating.toFixed(1)}</span>
//               <span style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.8rem' }}>({salon.total_ratings || 0})</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div style={{ background:'white', borderBottom:'1px solid var(--border)', position:'sticky', top:68, zIndex:10 }}>
//         <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 24px', display:'flex', overflowX:'auto' }}>
//           {TABS.map(t => (
//             <button key={t} onClick={() => setTab(t)} style={{
//               padding:'16px 20px', border:'none', background:'none', cursor:'pointer',
//               fontSize:'0.875rem', fontWeight: tab===t ? 600:400, whiteSpace:'nowrap',
//               color:       tab===t ? '#c9a84c':'var(--text-muted)',
//               borderBottom:`2px solid ${tab===t ? '#c9a84c':'transparent'}`,
//               transition:'all 0.15s', fontFamily:'"DM Sans",sans-serif',
//             }}>{t}</button>
//           ))}
//         </div>
//       </div>

//       {/* Body */}
//       <div style={{ maxWidth:1100, margin:'0 auto', padding:'32px 24px' }}>
//         <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:28, alignItems:'start' }}>

//           {/* Main */}
//           <div>
//             {tab === 'Overview' && <OverviewTab salon={salon} practitioners={practitioners} />}

//             {tab === 'Stylists' && (
//               <div>
//                 <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.3rem', fontWeight:600, marginBottom:20 }}>Our Stylists</h2>
//                 {practitioners.length ? (
//                   <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:18 }}>
//                     {practitioners.map(p => <PractitionerCard key={p.id} practitioner={p} />)}
//                   </div>
//                 ) : (
//                   <div style={{ textAlign:'center', padding:'48px 0', color:'var(--text-muted)' }}>
//                     <div style={{ fontSize:'2.5rem', marginBottom:12 }}>💇</div>
//                     <p>No stylists listed yet for this salon.</p>
//                   </div>
//                 )}
//               </div>
//             )}

//             {tab === 'Reviews' && (
//               <div>
//                 <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
//                   <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.3rem', fontWeight:600 }}>Customer Reviews</h2>
//                   {user && (
//                     <button onClick={() => setShowReviewForm(r => !r)} className="btn-primary" style={{ padding:'8px 18px', fontSize:'0.85rem' }}>
//                       {showReviewForm ? 'Cancel' : '+ Write Review'}
//                     </button>
//                   )}
//                 </div>
//                 {showReviewForm && (
//                   <div style={{ background:'white', borderRadius:16, padding:24, border:'1px solid var(--border)', marginBottom:24 }}>
//                     <h3 style={{ fontWeight:600, marginBottom:14, fontSize:'0.95rem' }}>Your Review</h3>
//                     <div style={{ display:'flex', gap:8, marginBottom:14 }}>
//                       {[1,2,3,4,5].map(n => (
//                         <button key={n} onClick={() => setReviewForm(p => ({...p, rating:n}))}
//                           style={{ fontSize:'1.4rem', background:'none', border:'none', cursor:'pointer', color: n<=reviewForm.rating ? '#c9a84c':'#e0dbd3', transition:'transform 0.1s' }}>
//                           ★
//                         </button>
//                       ))}
//                     </div>
//                     <textarea value={reviewForm.text} onChange={e => setReviewForm(p => ({...p, text:e.target.value}))}
//                       placeholder="Share your experience..." className="input" rows={4}
//                       style={{ resize:'vertical', fontFamily:'"DM Sans",sans-serif', marginBottom:12 }} />
//                     <button onClick={handleReview} disabled={submitting} className="btn-primary">
//                       {submitting ? 'Submitting...' : 'Submit Review'}
//                     </button>
//                   </div>
//                 )}
//                 <ReviewList reviews={salon.reviews || []} />
//               </div>
//             )}

//             {tab === 'AI Match' && <StylistMatch salonId={salon.id} />}

//             {tab === 'Map' && (
//               <div>
//                 <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.3rem', fontWeight:600, marginBottom:20 }}>Location</h2>
//                 <div style={{ borderRadius:16, overflow:'hidden', boxShadow:'var(--shadow-md)', height:450 }}>
//                   <SalonMap salons={[salon]}
//                     center={[parseFloat(salon.latitude||17.13), parseFloat(salon.longitude||80.35)]}
//                     zoom={15} />
//                 </div>
//                 <p style={{ color:'var(--text-muted)', fontSize:'0.85rem', marginTop:12 }}>📍 {salon.address}</p>
//               </div>
//             )}
//           </div>

//           {/* Sidebar */}
//           <SalonSidebar salon={salon} practitioners={practitioners} />
//         </div>
//       </div>
//     </div>
//   )
// }

// function OverviewTab({ salon, practitioners }) {
//   return (
//     <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
//       <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(130px,1fr))', gap:14 }}>
//         {[
//           { icon:'⭐', label:'Rating',     val:`${parseFloat(salon.rating||0).toFixed(1)} / 5` },
//           { icon:'💬', label:'Reviews',    val: salon.total_ratings || 0 },
//           { icon:'💇', label:'Stylists',   val: practitioners.length },
//           { icon:'🕒', label:'Hours',      val:'9 AM – 8 PM' },
//         ].map(c => (
//           <div key={c.label} style={{ background:'white', borderRadius:14, padding:'18px 16px', border:'1px solid var(--border)', textAlign:'center' }}>
//             <div style={{ fontSize:'1.5rem', marginBottom:6 }}>{c.icon}</div>
//             <div style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.1rem', fontWeight:600 }}>{c.val}</div>
//             <div style={{ fontSize:'0.75rem', color:'var(--text-muted)', marginTop:2 }}>{c.label}</div>
//           </div>
//         ))}
//       </div>

//       {salon.opening_hours_text && (
//         <div style={{ background:'white', borderRadius:16, padding:22, border:'1px solid var(--border)' }}>
//           <h3 style={{ fontFamily:'"Playfair Display",serif', fontWeight:600, fontSize:'1rem', marginBottom:10 }}>Opening Hours</h3>
//           <p style={{ color:'var(--text-muted)', fontSize:'0.875rem', lineHeight:1.7 }}>{salon.opening_hours_text}</p>
//         </div>
//       )}

//       {practitioners.length > 0 && (
//         <div>
//           <h3 style={{ fontFamily:'"Playfair Display",serif', fontWeight:600, fontSize:'1rem', marginBottom:14 }}>Featured Stylists</h3>
//           <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))', gap:16 }}>
//             {practitioners.slice(0,4).map(p => <PractitionerCard key={p.id} practitioner={p} />)}
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// function SalonSidebar({ salon, practitioners }) {
//   return (
//     <div style={{ display:'flex', flexDirection:'column', gap:16, position:'sticky', top:130 }}>
//       <div style={{ background:'linear-gradient(135deg,#1a1a2e,#16213e)', borderRadius:18, padding:24, textAlign:'center' }}>
//         <div style={{ fontSize:'2rem', marginBottom:10 }}>✂️</div>
//         <h3 style={{ fontFamily:'"Playfair Display",serif', color:'white', fontSize:'1.1rem', marginBottom:6 }}>Ready to book?</h3>
//         <p style={{ color:'rgba(255,255,255,0.45)', fontSize:'0.8rem', marginBottom:18 }}>
//           {practitioners.length} stylist{practitioners.length !== 1 ? 's' : ''} available
//         </p>
//         {practitioners.length > 0 ? (
//           <a href={`/book/${practitioners[0].id}`}
//             style={{ display:'block', padding:'12px', textAlign:'center', borderRadius:10, textDecoration:'none', fontWeight:600, color:'white', background:'linear-gradient(135deg,#c9a84c,#9a7535)', boxShadow:'0 4px 14px rgba(201,168,76,0.35)', fontFamily:'"DM Sans",sans-serif' }}>
//             Book Appointment →
//           </a>
//         ) : (
//           <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.82rem' }}>No stylists registered yet.</p>
//         )}
//       </div>

//       <div style={{ background:'white', borderRadius:16, padding:20, border:'1px solid var(--border)' }}>
//         <h4 style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:14 }}>Contact & Info</h4>
//         <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
//           {salon.phone && (
//             <a href={`tel:${salon.phone}`} style={{ display:'flex', gap:10, alignItems:'center', textDecoration:'none', color:'var(--charcoal)', fontSize:'0.875rem' }}>
//               <span style={{ background:'#fdf3d7', padding:'6px 8px', borderRadius:8 }}>📞</span> {salon.phone}
//             </a>
//           )}
//           {salon.website && (
//             <a href={salon.website} target="_blank" rel="noreferrer" style={{ display:'flex', gap:10, alignItems:'center', textDecoration:'none', color:'#c9a84c', fontSize:'0.875rem' }}>
//               <span style={{ background:'#fdf3d7', padding:'6px 8px', borderRadius:8 }}>🌐</span> Visit Website
//             </a>
//           )}
//           <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
//             <span style={{ background:'#fdf3d7', padding:'6px 8px', borderRadius:8, flexShrink:0 }}>📍</span>
//             <span style={{ fontSize:'0.85rem', color:'var(--text-muted)', lineHeight:1.5 }}>{salon.address || 'Address from OSM'}</span>
//           </div>
//         </div>
//       </div>

//       <div style={{ background:'white', borderRadius:16, padding:18, border:'1px solid var(--border)' }}>
//         <div style={{ display:'flex', alignItems:'center', gap:12 }}>
//           <div style={{ fontFamily:'"Playfair Display",serif', fontSize:'2.4rem', fontWeight:700, color:'#c9a84c' }}>
//             {parseFloat(salon.rating||0).toFixed(1)}
//           </div>
//           <div>
//             <div style={{ display:'flex', gap:2 }}>
//               {[1,2,3,4,5].map(i => <span key={i} style={{ color: i<=Math.round(salon.rating||0) ? '#c9a84c':'#e0dbd3' }}>★</span>)}
//             </div>
//             <div style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginTop:2 }}>{salon.total_ratings || 0} ratings</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }










import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getSalon, addReview }  from '../services/salonService'
import { getPractitioners }     from '../services/practitionerService'
import ReviewList               from '../components/salon/ReviewList'
import SalonMap                 from '../components/salon/SalonMap'
import StylistMatch             from '../components/ai/StylistMatch'
import Spinner                  from '../components/common/Spinner'
import { useAuth }              from '../hooks/useAuth'

const TABS = ['Overview', 'Stylists', 'Reviews', 'AI Match', 'Map']

export default function SalonDetail({ onToast }) {
  const { id }   = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [salon,         setSalon]         = useState(null)
  const [practitioners, setPractitioners] = useState([])
  const [loading,       setLoading]       = useState(true)
  const [tab,           setTab]           = useState('Overview')
  const [showForm,      setShowForm]      = useState(false)
  const [reviewForm,    setReviewForm]    = useState({ rating: 5, text: '' })
  const [submitting,    setSubmitting]    = useState(false)

  const load = () => {
    setLoading(true)
    Promise.all([getSalon(id), getPractitioners(id)])
      .then(([sr, pr]) => {
        setSalon(sr.data)
        // Prefer practitioners from salon serializer, fall back to separate call
        const fromSalon = sr.data.practitioners || []
        const fromApi   = pr.data.results || pr.data || []
        setPractitioners(fromSalon.length ? fromSalon : fromApi)
      })
      .catch(() => onToast?.('Could not load salon details', 'error'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [id])

  const handleReview = async () => {
    if (!reviewForm.text.trim()) return onToast?.('Please write something', 'warning')
    setSubmitting(true)
    try {
      await addReview(id, reviewForm)
      onToast?.('✓ Review submitted!')
      setShowForm(false)
      setReviewForm({ rating: 5, text: '' })
      load()
    } catch {
      onToast?.('Login required to write a review', 'error')
    } finally { setSubmitting(false) }
  }

  if (loading) return <Spinner label="Loading salon..." />
  if (!salon)  return (
    <div style={{ textAlign: 'center', padding: 80 }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>Salon not found.</p>
      <button onClick={() => navigate('/salons')} className="btn-primary">← Back to Salons</button>
    </div>
  )

  const rating  = parseFloat(salon.rating || 0)
  const reviews = salon.reviews || []

  return (
    <div style={{ background: 'var(--soft-white)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ position: 'relative', height: 300, overflow: 'hidden', background: 'linear-gradient(160deg,#1a1a2e,#0f3460)' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem', opacity: 0.12 }}>✂️</div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(26,26,46,0.92) 0%,rgba(26,26,46,0.3) 60%,transparent 100%)' }} />

        <button onClick={() => navigate('/salons')} style={{ position: 'absolute', top: 20, left: 20, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', borderRadius: 10, padding: '8px 16px', cursor: 'pointer', fontSize: '0.85rem', fontFamily: '"DM Sans",sans-serif' }}>
          ← Back
        </button>

        <div style={{ position: 'absolute', bottom: 24, left: 28, right: 28 }}>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: 10 }}>
            {salon.name}
          </h1>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            {salon.address && (
              <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem' }}>📍 {salon.address}</span>
            )}
            {salon.phone && (
              <a href={`tel:${salon.phone}`} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', textDecoration: 'none' }}>
                📞 {salon.phone}
              </a>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)', borderRadius: 99, padding: '4px 14px' }}>
              {[1,2,3,4,5].map(i => (
                <span key={i} style={{ color: i <= Math.round(rating) ? '#c9a84c' : 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>★</span>
              ))}
              <span style={{ color: 'white', fontWeight: 600, fontSize: '0.85rem', marginLeft: 2 }}>{rating.toFixed(1)}</span>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>({salon.total_ratings || reviews.length || 0})</span>
            </div>
            {practitioners.length > 0 && (
              <span style={{ background: 'rgba(201,168,76,0.2)', border: '1px solid rgba(201,168,76,0.4)', color: '#e8c97a', borderRadius: 99, padding: '4px 14px', fontSize: '0.8rem' }}>
                💇 {practitioners.length} stylist{practitioners.length !== 1 ? 's' : ''} available
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--border)', position: 'sticky', top: 68, zIndex: 10 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', overflowX: 'auto' }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '16px 20px', border: 'none', background: 'none', cursor: 'pointer',
              fontSize: '0.875rem', fontWeight: tab === t ? 600 : 400, whiteSpace: 'nowrap',
              color: tab === t ? '#c9a84c' : 'var(--text-muted)',
              borderBottom: `2px solid ${tab === t ? '#c9a84c' : 'transparent'}`,
              transition: 'all 0.15s', fontFamily: '"DM Sans",sans-serif',
            }}>{t}</button>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 28, alignItems: 'start' }}>

          {/* ── Main panel ── */}
          <div>

            {/* OVERVIEW TAB */}
            {tab === 'Overview' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 14 }}>
                  {[
                    { icon: '⭐', label: 'Rating',   val: `${rating.toFixed(1)} / 5` },
                    { icon: '💬', label: 'Reviews',  val: reviews.length },
                    { icon: '💇', label: 'Stylists', val: practitioners.length },
                    { icon: '🕒', label: 'Hours',    val: '9 AM – 8 PM' },
                  ].map(c => (
                    <div key={c.label} style={{ background: 'white', borderRadius: 14, padding: '18px 16px', border: '1px solid var(--border)', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>{c.icon}</div>
                      <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.1rem', fontWeight: 600 }}>{c.val}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{c.label}</div>
                    </div>
                  ))}
                </div>

                {/* About */}
                <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
                  <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 600, fontSize: '1.05rem', marginBottom: 12 }}>About this Salon</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {salon.name} is a professional salon offering a wide range of beauty services.
                    {salon.address ? ` Located at ${salon.address}.` : ''}
                    {practitioners.length > 0 ? ` Our ${practitioners.length} expert stylist${practitioners.length > 1 ? 's are' : ' is'} ready to serve you.` : ''}
                  </p>
                  {salon.opening_hours_text && (
                    <div style={{ marginTop: 14, padding: '10px 14px', background: '#fdf3d7', borderRadius: 8, fontSize: '0.85rem', color: '#9a7535' }}>
                      🕒 {salon.opening_hours_text}
                    </div>
                  )}
                </div>

                {/* Stylists preview */}
                {practitioners.length > 0 ? (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 600, fontSize: '1.05rem' }}>Our Stylists</h3>
                      <button onClick={() => setTab('Stylists')} style={{ color: '#c9a84c', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, fontFamily: '"DM Sans",sans-serif' }}>
                        View all →
                      </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16 }}>
                      {practitioners.slice(0, 4).map(p => (
                        <StylistCard key={p.id} p={p} />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 8 }}>💇</div>
                    <p>No stylists registered yet for this salon.</p>
                    <p style={{ fontSize: '0.82rem', marginTop: 6 }}>Run <code style={{ background: '#f0ede8', padding: '2px 6px', borderRadius: 4 }}>python manage.py seed_practitioners</code> to add stylists.</p>
                  </div>
                )}

                {/* Reviews preview */}
                {reviews.length > 0 && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                      <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 600, fontSize: '1.05rem' }}>Recent Reviews</h3>
                      <button onClick={() => setTab('Reviews')} style={{ color: '#c9a84c', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, fontFamily: '"DM Sans",sans-serif' }}>
                        All reviews →
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {reviews.slice(0, 2).map((r, i) => (
                        <div key={i} style={{ background: 'white', borderRadius: 12, padding: '14px 18px', border: '1px solid var(--border)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                            <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{r.author_name}</span>
                            <span style={{ color: '#c9a84c', fontSize: '0.82rem' }}>{'★'.repeat(r.rating)}</span>
                          </div>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>"{r.text}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STYLISTS TAB */}
            {tab === 'Stylists' && (
              <div>
                <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.3rem', fontWeight: 600, marginBottom: 20 }}>
                  Our Stylists ({practitioners.length})
                </h2>
                {practitioners.length > 0 ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 18 }}>
                    {practitioners.map(p => <StylistCard key={p.id} p={p} large />)}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: '3rem', marginBottom: 12 }}>💇</div>
                    <p style={{ marginBottom: 8 }}>No stylists registered for this salon yet.</p>
                    <p style={{ fontSize: '0.82rem' }}>
                      Run <code style={{ background: '#f0ede8', padding: '2px 6px', borderRadius: 4 }}>python manage.py seed_practitioners</code> to seed stylists.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* REVIEWS TAB */}
            {tab === 'Reviews' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.3rem', fontWeight: 600 }}>
                    Reviews ({reviews.length})
                  </h2>
                  {user ? (
                    <button onClick={() => setShowForm(f => !f)} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                      {showForm ? 'Cancel' : '+ Write Review'}
                    </button>
                  ) : (
                    <Link to="/login" style={{ textDecoration: 'none' }}>
                      <button className="btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>Login to Review</button>
                    </Link>
                  )}
                </div>

                {showForm && (
                  <div style={{  borderRadius: 16, padding: 24, border: '1px solid #f5e4a8', background: '#fffbf0', marginBottom: 24 }}>
                    <h3 style={{ fontWeight: 600, marginBottom: 14, fontSize: '0.95rem' }}>Your Review for {salon.name}</h3>
                    <div style={{ display: 'flex', gap: 4, marginBottom: 14, alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginRight: 8 }}>Rating:</span>
                      {[1,2,3,4,5].map(n => (
                        <button key={n} onClick={() => setReviewForm(p => ({ ...p, rating: n }))}
                          style={{ fontSize: '1.6rem', background: 'none', border: 'none', cursor: 'pointer', color: n <= reviewForm.rating ? '#c9a84c' : '#e0dbd3', transition: 'transform 0.1s', padding: 0 }}
                          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'}
                          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                          ★
                        </button>
                      ))}
                      <span style={{ marginLeft: 8, fontSize: '0.85rem', color: '#9a7535', fontWeight: 600 }}>
                        {['','Poor','Fair','Good','Great','Excellent'][reviewForm.rating]}
                      </span>
                    </div>
                    <textarea
                      value={reviewForm.text}
                      onChange={e => setReviewForm(p => ({ ...p, text: e.target.value }))}
                      placeholder={`Share your experience at ${salon.name}...`}
                      className="input" rows={4}
                      style={{ resize: 'vertical', fontFamily: '"DM Sans",sans-serif', marginBottom: 14 }}
                    />
                    <div style={{ display: 'flex', gap: 10 }}>
                      <button onClick={handleReview} disabled={submitting} className="btn-primary">
                        {submitting ? 'Submitting...' : 'Submit Review'}
                      </button>
                      <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                  </div>
                )}

                <ReviewList reviews={reviews} />
              </div>
            )}

            {/* AI MATCH TAB */}
            {tab === 'AI Match' && <StylistMatch salonId={salon.id} practitioners={practitioners} />}

            {/* MAP TAB */}
            {tab === 'Map' && (
              <div>
                <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.3rem', fontWeight: 600, marginBottom: 20 }}>Location</h2>
                {salon.latitude && salon.longitude ? (
                  <>
                    <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-md)', height: 450 }}>
                      <SalonMap
                        salons={[salon]}
                        center={[parseFloat(salon.latitude), parseFloat(salon.longitude)]}
                        zoom={15}
                      />
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 12 }}>📍 {salon.address}</p>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 12 }}>🗺</div>
                    <p>Location coordinates not available for this salon.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── SIDEBAR ── */}
          <Sidebar salon={salon} practitioners={practitioners} reviews={reviews} />
        </div>
      </div>
    </div>
  )
}

/* ── Stylist Card Component ── */
function StylistCard({ p, large = false }) {
  const rating = parseFloat(p.rating || 0)
  return (
    <div style={{
      background: 'white', borderRadius: 16, border: '1px solid var(--border)',
      overflow: 'hidden', boxShadow: 'var(--shadow-sm)', transition: 'all 0.25s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}>

      <div style={{ height: 5, background: 'linear-gradient(to right,#c9a84c,#9a7535)' }} />

      <div style={{ padding: '18px 20px 20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
          <div style={{
            width: 50, height: 50, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg,#fdf3d7,#e8c97a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: '"Playfair Display",serif', fontSize: '1.3rem', fontWeight: 700, color: '#9a7535',
          }}>
            {p.user?.first_name?.[0]?.toUpperCase() || 'S'}
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '0.95rem', fontWeight: 600, marginBottom: 2 }}>
              {p.user?.full_name || p.user?.first_name || 'Stylist'}
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 4 }}>
              {p.experience_years || 0} years experience
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              {[1,2,3,4,5].map(i => (
                <span key={i} style={{ color: i <= Math.round(rating) ? '#c9a84c' : '#e0dbd3', fontSize: '0.7rem' }}>★</span>
              ))}
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#9a7535', marginLeft: 2 }}>{rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        {/* Specialties */}
        {p.specialties?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
            {p.specialties.map(s => (
              <span key={s} style={{ background: '#fdf3d7', color: '#9a7535', border: '1px solid #f5e4a8', borderRadius: 99, padding: '2px 9px', fontSize: '0.7rem', fontWeight: 500 }}>
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Bio */}
        {large && p.bio && (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14, lineHeight: 1.55 }}>{p.bio}</p>
        )}

        {/* Book button */}
        <Link to={`/book/${p.id}`} style={{ textDecoration: 'none', display: 'block' }}>
          <button style={{
            width: '100%', padding: '10px', borderRadius: 10, border: 'none', cursor: 'pointer',
            fontWeight: 600, fontSize: '0.875rem', color: 'white', fontFamily: '"DM Sans",sans-serif',
            background: 'linear-gradient(135deg,#c9a84c,#9a7535)',
            boxShadow: '0 4px 12px rgba(201,168,76,0.3)', transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            📅 Book Appointment
          </button>
        </Link>
      </div>
    </div>
  )
}

/* ── Sidebar ── */
function Sidebar({ salon, practitioners, reviews }) {
  const rating = parseFloat(salon.rating || 0)
  const avgReviewRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : rating.toFixed(1)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 130 }}>

      {/* Book CTA */}
      <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#16213e)', borderRadius: 18, padding: 24, textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 10 }}>✂️</div>
        <h3 style={{ fontFamily: '"Playfair Display",serif', color: 'white', fontSize: '1.15rem', marginBottom: 6 }}>
          Ready to book?
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem', marginBottom: 20 }}>
          {practitioners.length > 0
            ? `${practitioners.length} stylist${practitioners.length !== 1 ? 's' : ''} available`
            : 'No stylists yet'}
        </p>
        {practitioners.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {practitioners.slice(0, 3).map(p => (
              <Link key={p.id} to={`/book/${p.id}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
                  background: 'rgba(255,255,255,0.08)', borderRadius: 10, border: '1px solid rgba(255,255,255,0.12)',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'white', fontSize: '0.85rem', flexShrink: 0 }}>
                    {p.user?.first_name?.[0]?.toUpperCase() || 'S'}
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <p style={{ color: 'white', fontSize: '0.82rem', fontWeight: 500, marginBottom: 1 }}>{p.user?.full_name || 'Stylist'}</p>
                    <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.72rem' }}>★ {parseFloat(p.rating||0).toFixed(1)} · Tap to book</p>
                  </div>
                  <span style={{ color: '#c9a84c', fontSize: '0.8rem' }}>→</span>
                </div>
              </Link>
            ))}
            {practitioners.length > 3 && (
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', textAlign: 'center', marginTop: 4 }}>
                +{practitioners.length - 3} more stylists
              </p>
            )}
          </div>
        ) : (
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>No stylists registered yet.</p>
        )}
      </div>

      {/* Contact */}
      <div style={{ background: 'white', borderRadius: 16, padding: 20, border: '1px solid var(--border)' }}>
        <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 14 }}>Contact & Info</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ background: '#fdf3d7', padding: '6px 8px', borderRadius: 8, flexShrink: 0 }}>📍</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              {salon.address || 'Address from OpenStreetMap'}
            </span>
          </div>
          {salon.phone && (
            <a href={`tel:${salon.phone}`} style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none', color: 'var(--charcoal)' }}>
              <span style={{ background: '#fdf3d7', padding: '6px 8px', borderRadius: 8 }}>📞</span>
              <span style={{ fontSize: '0.875rem' }}>{salon.phone}</span>
            </a>
          )}
          {salon.website && (
            <a href={salon.website} target="_blank" rel="noreferrer" style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none', color: '#c9a84c' }}>
              <span style={{ background: '#fdf3d7', padding: '6px 8px', borderRadius: 8 }}>🌐</span>
              <span style={{ fontSize: '0.875rem' }}>Visit Website</span>
            </a>
          )}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ background: '#fdf3d7', padding: '6px 8px', borderRadius: 8 }}>🕒</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {salon.opening_hours_text || 'Mon–Sat: 9 AM – 8 PM'}
            </span>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div style={{ background: 'white', borderRadius: 16, padding: 18, border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '2.6rem', fontWeight: 700, color: '#c9a84c', lineHeight: 1 }}>
            {avgReviewRating}
          </div>
          <div>
            <div style={{ display: 'flex', gap: 2, marginBottom: 4 }}>
              {[1,2,3,4,5].map(i => (
                <span key={i} style={{ color: i <= Math.round(avgReviewRating) ? '#c9a84c' : '#e0dbd3', fontSize: '0.9rem' }}>★</span>
              ))}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {reviews.length} review{reviews.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}