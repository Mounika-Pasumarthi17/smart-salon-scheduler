// // import { Link } from 'react-router-dom'
// // import { useContext } from 'react'
// // import { useEffect, useRef } from 'react'
// // import { AuthContext } from '../context/AuthContext'

// // const features = [
// //   {
// //     icon: '✂️',
// //     title: 'Expert Stylists',
// //     desc: 'AI-matched to your preferences, past bookings, and service needs.',
// //     color: '#fdf3d7',
// //     accent: '#c9a84c',
// //   },
// //   {
// //     icon: '📅',
// //     title: 'Instant Booking',
// //     desc: 'Real-time 30-minute slots with a 10-minute secure hold while you pay.',
// //     color: '#e8f8f1',
// //     accent: '#1a8a54',
// //   },
// //   {
// //     icon: '⭐',
// //     title: 'Verified Reviews',
// //     desc: 'Sentiment-analyzed reviews surface the best stylists automatically.',
// //     color: '#e8f0fe',
// //     accent: '#1d4ed8',
// //   },
// // ]

// // const steps = [
// //   { num: '01', title: 'Browse Salons', desc: 'Find real local salons pulled from OpenStreetMap.' },
// //   { num: '02', title: 'Pick a Stylist', desc: 'Filter by specialty, rating, and availability.' },
// //   { num: '03', title: 'Book & Pay',     desc: 'Secure your slot in seconds. SMS confirmation sent.' },
// // ]

// // export default function Home() {
// //   const heroRef = useRef(null)
// //    const { user } = useContext(AuthContext)

// //   useEffect(() => {
// //     const items = heroRef.current?.querySelectorAll('.animate-fade-up')
// //     items?.forEach((el, i) => {
// //       el.style.opacity = 0
// //       el.style.animationDelay = `${i * 0.12}s`
// //       el.style.animationFillMode = 'forwards'
// //     })
// //   }, [])

// //   return (
// //     <div style={{ background: 'var(--soft-white)' }}>

// //       {/* ── Hero ─────────────────────────────── */}
// //       <section ref={heroRef} style={{
// //         position: 'relative', overflow: 'hidden',
// //         background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
// //         padding: '100px 24px 120px',
// //         textAlign: 'center',
// //       }}>
// //         {/* Decorative circles */}
// //         <div style={{
// //           position: 'absolute', top: -80, right: -80,
// //           width: 400, height: 400, borderRadius: '50%',
// //           background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)',
// //           pointerEvents: 'none',
// //         }} />
// //         <div style={{
// //           position: 'absolute', bottom: -60, left: -60,
// //           width: 300, height: 300, borderRadius: '50%',
// //           background: 'radial-gradient(circle, rgba(78,205,196,0.1) 0%, transparent 70%)',
// //           pointerEvents: 'none',
// //         }} />

// //         <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative' }}>
// //           <div className="animate-fade-up" style={{
// //             display: 'inline-flex', alignItems: 'center', gap: 8,
// //             background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)',
// //             borderRadius: 99, padding: '6px 16px', marginBottom: 28,
// //           }}>
// //             <span style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em',
// //                            textTransform: 'uppercase', color: '#e8c97a' }}>
// //               ✦ AI-Powered Scheduling
// //             </span>
// //           </div>

// //           <h1 className="animate-fade-up" style={{
// //             fontFamily: '"Playfair Display", serif',
// //             fontSize: 'clamp(2.4rem, 6vw, 4rem)',
// //             fontWeight: 700, color: 'white', lineHeight: 1.1,
// //             marginBottom: 20, letterSpacing: '-0.02em',
// //           }}>
// //             Book Your Perfect<br />
// //             <span style={{ color: '#c9a84c' }}>Salon Experience</span>
// //           </h1>

// //           <p className="animate-fade-up" style={{
// //             fontSize: '1.1rem', color: 'rgba(255,255,255,0.65)',
// //             maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.7,
// //           }}>
// //             Browse real salons, pick your favorite stylist, and book instantly — with smart matching that learns your preferences.
// //           </p>

// //           <div className="animate-fade-up" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
// //             <Link to="/salons" className="btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
// //               Browse Salons →
// //             </Link>
// //             {/* <Link to="/register" className="btn-secondary" style={{
// //               padding: '14px 32px', fontSize: '1rem',
// //               background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.2)',
// //               color: 'white',
// //             }}>
// //               Create Account
// //             </Link> */}
// //             {!user && (
// //               <Link to="/register" className="btn-secondary" style={{
// //                 padding: '14px 32px', fontSize: '1rem',
// //                 background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.2)',
// //                 color: 'white',
// //               }}>
// //                 Create Account
// //               </Link>
// //             )}


// //           </div>

// //           {/* Stats row */}
// //           <div className="animate-fade-up" style={{
// //             display: 'flex', gap: 32, justifyContent: 'center', marginTop: 56,
// //             paddingTop: 48, borderTop: '1px solid rgba(255,255,255,0.1)',
// //             flexWrap: 'wrap',
// //           }}>
// //             {[
// //               { val: '500+', label: 'Salons Listed' },
// //               { val: '30min', label: 'Slot Precision' },
// //               { val: '10min', label: 'Secure Hold' },
// //               { val: '24/7', label: 'Online Booking' },
// //             ].map(s => (
// //               <div key={s.label} style={{ textAlign: 'center' }}>
// //                 <div style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.6rem',
// //                               fontWeight: 700, color: '#c9a84c' }}>{s.val}</div>
// //                 <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)',
// //                               letterSpacing: '0.06em', marginTop: 2 }}>{s.label}</div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── Features ─────────────────────────── */}
// //       <section style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
// //         <div style={{ textAlign: 'center', marginBottom: 52 }}>
// //           <p className="section-label">Why SmartSalon</p>
// //           <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.6rem,3vw,2.2rem)',
// //                        fontWeight: 700, marginTop: 10, color: 'var(--charcoal)' }}>
// //             Everything you need, nothing you don't
// //           </h2>
// //         </div>
// //         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
// //           {features.map((f, i) => (
// //             <div key={f.title} className="card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
// //               <div style={{
// //                 width: 52, height: 52, borderRadius: 14,
// //                 background: f.color, display: 'flex', alignItems: 'center',
// //                 justifyContent: 'center', fontSize: '1.5rem', marginBottom: 18,
// //               }}>{f.icon}</div>
// //               <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.2rem',
// //                            fontWeight: 600, marginBottom: 10, color: 'var(--charcoal)' }}>
// //                 {f.title}
// //               </h3>
// //               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
// //                 {f.desc}
// //               </p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ── How it works ─────────────────────── */}
// //       <section style={{ background: 'var(--charcoal)', padding: '80px 24px' }}>
// //         <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
// //           <p className="section-label" style={{ color: '#c9a84c' }}>Simple Process</p>
// //           <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.6rem,3vw,2.2rem)',
// //                        fontWeight: 700, color: 'white', marginTop: 10, marginBottom: 52 }}>
// //             Booked in 3 easy steps
// //           </h2>
// //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2 }}>
// //             {steps.map((s, i) => (
// //               <div key={s.num} style={{ padding: '32px 24px', position: 'relative' }}>
// //                 {i < steps.length - 1 && (
// //                   <div style={{ position: 'absolute', right: 0, top: '50%',
// //                                 width: 1, height: 40, background: 'rgba(255,255,255,0.1)',
// //                                 transform: 'translateY(-50%)' }} />
// //                 )}
// //                 <div style={{ fontFamily: '"Playfair Display", serif', fontSize: '2.5rem',
// //                               fontWeight: 700, color: 'rgba(201,168,76,0.3)', marginBottom: 16 }}>
// //                   {s.num}
// //                 </div>
// //                 <h3 style={{ color: 'white', fontWeight: 600, fontSize: '1rem', marginBottom: 8 }}>
// //                   {s.title}
// //                 </h3>
// //                 <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 1.6 }}>
// //                   {s.desc}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── CTA ──────────────────────────────── */}
// //       <section style={{ padding: '80px 24px', textAlign: 'center' }}>
// //         <div style={{ maxWidth: 520, margin: '0 auto' }}>
// //           <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.6rem,3vw,2.2rem)',
// //                        fontWeight: 700, marginBottom: 16 }}>
// //             Ready for your next look?
// //           </h2>
// //           <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>
// //             Join thousands booking smarter with SmartSalon.
// //           </p>
// //           <Link to="/salons" className="btn-primary" style={{ padding: '14px 36px', fontSize: '1rem' }}>
// //             Find a Salon Near You →
// //           </Link>
// //         </div>
// //       </section>

// //       {/* ── Footer ───────────────────────────── */}
// //       <footer style={{ borderTop: '1px solid var(--border)', padding: '28px 24px', textAlign: 'center' }}>
// //         <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
// //           © 2026 SmartSalon · Built with ♥ · Powered by OpenStreetMap
// //         </p>
// //       </footer>
// //     </div>
// //   )
// // }





// // import { Link, useNavigate } from 'react-router-dom'
// // import { useState } from 'react'
// // import { syncSalons } from '../services/salonService'

// // const FEATURES = [
// //   { icon:'✂️', title:'Expert Stylists',    desc:'AI-matched to your preferences, specialties, and booking history.',    bg:'#fdf3d7', accent:'#c9a84c' },
// //   { icon:'📅', title:'Instant Booking',    desc:'Real-time 30-minute slots with a 10-minute hold while you pay.',      bg:'#e8f8f1', accent:'#1a8a54' },
// //   { icon:'⭐', title:'Verified Reviews',   desc:'Sentiment-analyzed reviews from real customers surface the best stylists.', bg:'#e8f0fe', accent:'#1d4ed8' },
// //   { icon:'🤖', title:'AI Smart Match',     desc:'Our algorithm scores stylists on rating, specialty, workload & history.', bg:'#fce7f3', accent:'#9d174d' },
// // ]
// // const STEPS = [
// //   { n:'01', t:'Find a Salon', d:'Search by city. We pull real data from OpenStreetMap — no fake listings.' },
// //   { n:'02', t:'Pick a Stylist', d:'Filter by specialty, rating, and real-time availability.' },
// //   { n:'03', t:'Book & Confirm', d:'Your slot is held for 10 minutes. Pay securely and get SMS confirmation.' },
// // ]

// // export default function Home() {
// //   const navigate           = useNavigate()
// //   const [loc, setLoc]      = useState('Chirala Andhra Pradesh')
// //   const [finding, setFinding] = useState(false)

// //   const handleFind = async () => {
// //     setFinding(true)
// //     try {
// //       await syncSalons(loc, 15000)
// //     } catch {}
// //     setFinding(false)
// //     navigate(`/salons?location=${encodeURIComponent(loc)}`)
// //   }

// //   return (
// //     <div style={{ background:'var(--soft-white)' }}>

// //       {/* ── Hero ── */}
// //       <section style={{ position:'relative', overflow:'hidden', background:'linear-gradient(160deg,#1a1a2e 0%,#16213e 55%,#0f3460 100%)', padding:'100px 24px 120px', textAlign:'center' }}>
// //         <div style={{ position:'absolute', top:-100, right:-100, width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 70%)', pointerEvents:'none' }} />
// //         <div style={{ position:'absolute', bottom:-80, left:-80, width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(78,205,196,0.08) 0%,transparent 70%)', pointerEvents:'none' }} />

// //         <div style={{ maxWidth:740, margin:'0 auto', position:'relative' }}>
// //           <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(201,168,76,0.15)', border:'1px solid rgba(201,168,76,0.3)', borderRadius:99, padding:'6px 18px', marginBottom:28 }}>
// //             <span style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'#e8c97a' }}>✦ AI-Powered Salon Scheduling</span>
// //           </div>

// //           <h1 style={{ fontFamily:'"Playfair Display",serif', fontSize:'clamp(2.4rem,6vw,4rem)', fontWeight:700, color:'white', lineHeight:1.1, marginBottom:20 }}>
// //             Book Your Perfect<br /><span style={{ color:'#c9a84c' }}>Salon Experience</span>
// //           </h1>
// //           <p style={{ fontSize:'1.05rem', color:'rgba(255,255,255,0.6)', maxWidth:500, margin:'0 auto 44px', lineHeight:1.7 }}>
// //             Browse real local salons, pick your stylist, and book instantly with AI-powered matching.
// //           </p>

// //           {/* Search bar */}
// //           <div style={{ display:'flex', gap:10, maxWidth:560, margin:'0 auto', background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:14, padding:8 }}>
// //             <span style={{ paddingLeft:10, fontSize:'1.1rem', display:'flex', alignItems:'center' }}>📍</span>
// //             <input value={loc} onChange={e => setLoc(e.target.value)}
// //               placeholder="Enter your city..."
// //               style={{ flex:1, background:'transparent', border:'none', outline:'none', color:'white', fontSize:'0.95rem', fontFamily:'"DM Sans",sans-serif' }}
// //               onKeyDown={e => e.key === 'Enter' && handleFind()}
// //             />
// //             <button onClick={handleFind} disabled={finding}
// //               style={{ padding:'10px 24px', borderRadius:10, border:'none', cursor:'pointer', fontWeight:600, fontSize:'0.9rem', fontFamily:'"DM Sans",sans-serif', background:'linear-gradient(135deg,#c9a84c,#9a7535)', color:'white', boxShadow:'0 4px 14px rgba(201,168,76,0.4)', whiteSpace:'nowrap' }}>
// //               {finding ? 'Finding...' : 'Find Salons →'}
// //             </button>
// //           </div>

// //           {/* Stats */}
// //           <div style={{ display:'flex', gap:36, justifyContent:'center', marginTop:60, paddingTop:48, borderTop:'1px solid rgba(255,255,255,0.08)', flexWrap:'wrap' }}>
// //             {[{v:'500+',l:'Salons'},{v:'30min',l:'Slots'},{v:'10min',l:'Hold Time'},{v:'24/7',l:'Booking'}].map(s => (
// //               <div key={s.l} style={{ textAlign:'center' }}>
// //                 <div style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.6rem', fontWeight:700, color:'#c9a84c' }}>{s.v}</div>
// //                 <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.4)', letterSpacing:'0.06em', marginTop:2 }}>{s.l}</div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── Features ── */}
// //       <section style={{ padding:'80px 24px', maxWidth:1100, margin:'0 auto' }}>
// //         <div style={{ textAlign:'center', marginBottom:52 }}>
// //           <p style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'#c9a84c', marginBottom:10 }}>Why SmartSalon</p>
// //           <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'clamp(1.6rem,3vw,2.2rem)', fontWeight:700 }}>Everything you need, nothing you don't</h2>
// //         </div>
// //         <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:24 }}>
// //           {FEATURES.map((f,i) => (
// //             <div key={f.title} className="card animate-fade-up" style={{ animationDelay:`${i*0.08}s`, opacity:0 }}>
// //               <div style={{ width:52, height:52, borderRadius:14, background:f.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', marginBottom:18 }}>{f.icon}</div>
// //               <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.1rem', fontWeight:600, marginBottom:8 }}>{f.title}</h3>
// //               <p style={{ color:'var(--text-muted)', fontSize:'0.875rem', lineHeight:1.7 }}>{f.desc}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ── How it works ── */}
// //       <section style={{ background:'var(--charcoal)', padding:'80px 24px' }}>
// //         <div style={{ maxWidth:900, margin:'0 auto', textAlign:'center' }}>
// //           <p style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'#c9a84c', marginBottom:10 }}>Simple Process</p>
// //           <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'clamp(1.6rem,3vw,2.2rem)', fontWeight:700, color:'white', marginBottom:52 }}>Booked in 3 easy steps</h2>
// //           <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:2 }}>
// //             {STEPS.map((s,i) => (
// //               <div key={s.n} style={{ padding:'32px 24px' }}>
// //                 <div style={{ fontFamily:'"Playfair Display",serif', fontSize:'2.5rem', fontWeight:700, color:'rgba(201,168,76,0.3)', marginBottom:14 }}>{s.n}</div>
// //                 <h3 style={{ color:'white', fontWeight:600, fontSize:'1rem', marginBottom:8 }}>{s.t}</h3>
// //                 <p style={{ color:'rgba(255,255,255,0.45)', fontSize:'0.875rem', lineHeight:1.6 }}>{s.d}</p>
// //               </div>
// //             ))}
// //           </div>
// //           <div style={{ marginTop:48 }}>
// //             <Link to="/salons" style={{ textDecoration:'none', display:'inline-block', padding:'14px 36px', borderRadius:10, fontWeight:600, fontSize:'1rem', color:'white', background:'linear-gradient(135deg,#c9a84c,#9a7535)', boxShadow:'0 4px 20px rgba(201,168,76,0.4)' }}>
// //               Browse Salons Near You →
// //             </Link>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── Footer ── */}
// //       <footer style={{ borderTop:'1px solid var(--border)', padding:'24px', textAlign:'center' }}>
// //         <p style={{ color:'var(--text-muted)', fontSize:'0.85rem' }}>© 2026 SmartSalon · Powered by OpenStreetMap · No API key needed</p>
// //       </footer>
// //     </div>
// //   )
// // }








// import { Link, useNavigate } from 'react-router-dom'
// import { useState } from 'react'
// import { syncSalons } from '../services/salonService'

// const FEATURES = [
//   {
//     icon: '✂️',
//     title: 'Expert Stylists',
//     desc: 'AI-matched to your preferences, specialties, and booking history.',
//     bg: '#fdf3d7',
//     link: '/salons',
//     cta: 'Browse Stylists',
//   },
//   {
//     icon: '📅',
//     title: 'Instant Booking',
//     desc: 'Real-time 30-minute slots with a 10-minute secure hold while you pay.',
//     bg: '#e8f8f1',
//     link: '/salons',
//     cta: 'Book Now',
//   },
//   {
//     icon: '⭐',
//     title: 'Verified Reviews',
//     desc: 'Sentiment-analyzed reviews from real customers surface the best stylists.',
//     bg: '#e8f0fe',
//     link: '/salons',
//     cta: 'Read Reviews',
//   },
//   {
//     icon: '🤖',
//     title: 'AI Smart Match',
//     desc: 'Our algorithm scores stylists on rating, specialty, workload & history.',
//     bg: '#fce7f3',
//     link: '/salons',
//     cta: 'Try AI Match',
//   },
// ]

// const STEPS = [
//   { n: '01', t: 'Find a Salon',    d: 'Search by city. Real data from OpenStreetMap — no fake listings.' },
//   { n: '02', t: 'Pick a Stylist',  d: 'Filter by specialty, rating, and real-time slot availability.' },
//   { n: '03', t: 'Book & Confirm',  d: 'Slot held 10 min. Pay and get instant SMS confirmation.' },
// ]

// export default function Home() {
//   const navigate            = useNavigate()
//   const [loc, setLoc]       = useState('Chirala Andhra Pradesh')
//   const [finding, setFinding] = useState(false)

//   const handleFind = async () => {
//     if (!loc.trim()) return
//     setFinding(true)
//     try { await syncSalons(loc, 15000) } catch {}
//     setFinding(false)
//     navigate(`/salons?location=${encodeURIComponent(loc)}`)
//   }

//   return (
//     <div style={{ background: 'var(--soft-white)' }}>

//       {/* ── HERO ── */}
//       <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg,#1a1a2e 0%,#16213e 55%,#0f3460 100%)', padding: '100px 24px 120px', textAlign: 'center' }}>
//         <div style={{ position: 'absolute', top: -120, right: -120, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,76,0.13) 0%,transparent 70%)', pointerEvents: 'none' }} />
//         <div style={{ position: 'absolute', bottom: -80, left: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(78,205,196,0.08) 0%,transparent 70%)', pointerEvents: 'none' }} />

//         <div style={{ maxWidth: 740, margin: '0 auto', position: 'relative' }}>
//           <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 99, padding: '6px 18px', marginBottom: 28 }}>
//             <span style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#e8c97a' }}>✦ AI-Powered Salon Scheduling</span>
//           </div>

//           <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(2.4rem,6vw,4rem)', fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 20 }}>
//             Book Your Perfect<br /><span style={{ color: '#c9a84c' }}>Salon Experience</span>
//           </h1>
//           <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.6)', maxWidth: 500, margin: '0 auto 44px', lineHeight: 1.7 }}>
//             Browse real local salons, pick your stylist, and book instantly with AI-powered matching.
//           </p>

//           {/* Search */}
//           <div style={{ display: 'flex', gap: 10, maxWidth: 560, margin: '0 auto 48px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 14, padding: 8 }}>
//             <span style={{ paddingLeft: 10, fontSize: '1.1rem', display: 'flex', alignItems: 'center' }}>📍</span>
//             <input
//               value={loc} onChange={e => setLoc(e.target.value)}
//               placeholder="Enter your city..."
//               onKeyDown={e => e.key === 'Enter' && handleFind()}
//               style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'white', fontSize: '0.95rem', fontFamily: '"DM Sans",sans-serif' }}
//             />
//             <button onClick={handleFind} disabled={finding}
//               style={{ padding: '10px 24px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', fontFamily: '"DM Sans",sans-serif', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', color: 'white', whiteSpace: 'nowrap' }}>
//               {finding ? 'Searching...' : 'Find Salons →'}
//             </button>
//           </div>

//           {/* Quick links */}
//           <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
//             <Link to="/salons" style={{ textDecoration: 'none', padding: '10px 24px', borderRadius: 99, border: '1.5px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.75)', fontSize: '0.875rem', fontFamily: '"DM Sans",sans-serif' }}>
//               Browse All Salons
//             </Link>
//             <Link to="/register" style={{ textDecoration: 'none', padding: '10px 24px', borderRadius: 99, border: '1.5px solid rgba(201,168,76,0.5)', color: '#e8c97a', fontSize: '0.875rem', fontFamily: '"DM Sans",sans-serif' }}>
//               Create Free Account
//             </Link>
//           </div>

//           {/* Stats */}
//           <div style={{ display: 'flex', gap: 36, justifyContent: 'center', marginTop: 60, paddingTop: 48, borderTop: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap' }}>
//             {[{ v: '500+', l: 'Salons' }, { v: '30min', l: 'Slots' }, { v: '10min', l: 'Hold Time' }, { v: '24/7', l: 'Booking' }].map(s => (
//               <div key={s.l} style={{ textAlign: 'center' }}>
//                 <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.6rem', fontWeight: 700, color: '#c9a84c' }}>{s.v}</div>
//                 <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.06em', marginTop: 2 }}>{s.l}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── FEATURE CARDS — ALL CLICKABLE ── */}
//       <section style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
//         <div style={{ textAlign: 'center', marginBottom: 52 }}>
//           <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 10 }}>Why SmartSalon</p>
//           <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 700 }}>
//             Everything you need, nothing you don't
//           </h2>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 24 }}>
//           {FEATURES.map((f, i) => (
//             <Link
//               key={f.title}
//               to={f.link}
//               style={{ textDecoration: 'none' }}
//             >
//               <div
//                 style={{
//                   background: 'white', borderRadius: 20, padding: '28px 24px',
//                   border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)',
//                   cursor: 'pointer', transition: 'all 0.25s', height: '100%',
//                   display: 'flex', flexDirection: 'column', gap: 0,
//                 }}
//                 onMouseEnter={e => {
//                   e.currentTarget.style.transform = 'translateY(-6px)'
//                   e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.12)'
//                   e.currentTarget.style.borderColor = '#c9a84c'
//                 }}
//                 onMouseLeave={e => {
//                   e.currentTarget.style.transform = 'translateY(0)'
//                   e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
//                   e.currentTarget.style.borderColor = 'var(--border)'
//                 }}
//               >
//                 <div style={{ width: 56, height: 56, borderRadius: 16, background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', marginBottom: 20 }}>
//                   {f.icon}
//                 </div>
//                 <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.1rem', fontWeight: 600, marginBottom: 10, color: '#1a1a2e' }}>
//                   {f.title}
//                 </h3>
//                 <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, flex: 1 }}>
//                   {f.desc}
//                 </p>
//                 <div style={{ marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 6, color: '#c9a84c', fontSize: '0.82rem', fontWeight: 600 }}>
//                   {f.cta} <span>→</span>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* ── HOW IT WORKS ── */}
//       <section style={{ background: '#1a1a2e', padding: '80px 24px' }}>
//         <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
//           <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 10 }}>Simple Process</p>
//           <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 700, color: 'white', marginBottom: 52 }}>
//             Booked in 3 easy steps
//           </h2>
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 2 }}>
//             {STEPS.map((s, i) => (
//               <div key={s.n} style={{ padding: '32px 24px', borderRight: i < STEPS.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
//                 <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '2.5rem', fontWeight: 700, color: 'rgba(201,168,76,0.3)', marginBottom: 14 }}>{s.n}</div>
//                 <h3 style={{ color: 'white', fontWeight: 600, fontSize: '1rem', marginBottom: 8 }}>{s.t}</h3>
//                 <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem', lineHeight: 1.6 }}>{s.d}</p>
//               </div>
//             ))}
//           </div>
//           <div style={{ marginTop: 48 }}>
//             <Link to="/salons" style={{ textDecoration: 'none', display: 'inline-block', padding: '14px 36px', borderRadius: 10, fontWeight: 600, fontSize: '1rem', color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', boxShadow: '0 4px 20px rgba(201,168,76,0.4)', fontFamily: '"DM Sans",sans-serif' }}>
//               Browse Salons Near You →
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* ── FOOTER ── */}
//       <footer style={{ borderTop: '1px solid var(--border)', padding: '24px', textAlign: 'center' }}>
//         <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
//           © 2026 SmartSalon · Powered by OpenStreetMap · No API key needed
//         </p>
//       </footer>
//     </div>
//   )
// }





import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { syncSalons } from '../services/salonService'

const FEATURES = [
  { icon: '✂️', title: 'Expert Stylists',   desc: 'AI-matched to your preferences, specialties, and booking history.', bg: 'linear-gradient(135deg,#fdf3d7,#fde68a)', accent: '#c9a84c' },
  { icon: '📅', title: 'Instant Booking',   desc: 'Real-time 30-minute slots with a 10-minute secure hold while you pay.', bg: 'linear-gradient(135deg,#d1fae5,#6ee7b7)', accent: '#059669' },
  { icon: '⭐', title: 'Verified Reviews',  desc: 'Sentiment-analyzed reviews from real customers surface the best stylists.', bg: 'linear-gradient(135deg,#dbeafe,#93c5fd)', accent: '#2563eb' },
  { icon: '🤖', title: 'AI Smart Match',    desc: 'Our algorithm scores stylists on rating, specialty, workload & history.', bg: 'linear-gradient(135deg,#fce7f3,#f9a8d4)', accent: '#db2777' },
]

const STATS = [
  { v: '500+',  l: 'Salons' },
  { v: '30min', l: 'Slot Precision' },
  { v: '10min', l: 'Hold Time' },
  { v: '24/7',  l: 'Online Booking' },
]

const STEPS = [
  { n: '01', t: 'Find a Salon',   d: 'Search by city. Real data from OpenStreetMap — no fake listings.', icon: '🔍' },
  { n: '02', t: 'Pick a Stylist', d: 'Filter by specialty, rating, and real-time availability.',          icon: '💇' },
  { n: '03', t: 'Book & Confirm', d: 'Slot held 10 min. Pay and get instant email confirmation.',          icon: '✅' },
]

export default function Home() {
  const { user }              = useAuth()
  const navigate              = useNavigate()
  const [loc, setLoc]         = useState('')
  const [finding, setFinding] = useState(false)

  const handleFind = async () => {
    const location = loc.trim() || 'Chirala Andhra Pradesh'
    setFinding(true)
    try { await syncSalons(location, 15000) } catch {}
    setFinding(false)
    navigate(`/salons?location=${encodeURIComponent(location)}`)
  }

  return (
    <div style={{ background: '#faf9f6', fontFamily: '"DM Sans",sans-serif' }}>

      {/* ══════════════ HERO ══════════════ */}
      <section style={{ position: 'relative', overflow: 'hidden', minHeight: '92vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(145deg,#0d0d1a 0%,#1a1a2e 40%,#16213e 70%,#0f3460 100%)' }}>

        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: -200, right: -200, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -150, left: -150, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(78,205,196,0.08) 0%,transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '30%', left: '5%', width: 2, height: 200, background: 'linear-gradient(to bottom,transparent,rgba(201,168,76,0.4),transparent)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 32px', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: user ? '1fr' : '1fr 1fr', gap: 60, alignItems: 'center' }}>

            {/* Left content */}
            <div style={{ textAlign: user ? 'center' : 'left' }}>
              {/* Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.35)', borderRadius: 99, padding: '6px 18px', marginBottom: 32 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#c9a84c', display: 'inline-block', boxShadow: '0 0 8px #c9a84c' }} />
                <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#e8c97a' }}>AI-Powered Salon Scheduling</span>
              </div>

              <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(2.6rem,5vw,4.2rem)', fontWeight: 700, color: 'white', lineHeight: 1.08, marginBottom: 24, letterSpacing: '-0.02em' }}>
                Book Your<br />
                <span style={{ background: 'linear-gradient(135deg,#c9a84c,#f5d78e,#c9a84c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Perfect Salon</span><br />
                
              </h1>

              <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.75, marginBottom: 40, maxWidth: user ? 580 : '100%', margin: user ? '0 auto 40px' : '0 0 40px' }}>
                Browse real local salons, pick your stylist, and book instantly — with smart AI matching that learns your preferences.
              </p>

              {/* CTA buttons — auth-aware */}
              {user ? (
                <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/salons" style={{ textDecoration: 'none' }}>
                    <button style={btnGold}>Browse All Salons →</button>
                  </Link>
                  <Link to="/my-bookings" style={{ textDecoration: 'none' }}>
                    <button style={btnGhost}>My Bookings</button>
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  <Link to="/register" style={{ textDecoration: 'none' }}>
                    <button style={btnGold}>Create Free Account</button>
                  </Link>
                  <Link to="/login" style={{ textDecoration: 'none' }}>
                    <button style={btnGhost}>Sign In</button>
                  </Link>
                </div>
              )}

              {/* Stats */}
              <div style={{ display: 'flex', gap: 0, marginTop: 56, paddingTop: 40, borderTop: '1px solid rgba(255,255,255,0.07)', flexWrap: 'wrap', justifyContent: user ? 'center' : 'flex-start' }}>
                {STATS.map((s, i) => (
                  <div key={s.l} style={{ paddingRight: 36, marginRight: 36, borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none', textAlign: 'left', marginBottom: 12 }}>
                    <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.7rem', fontWeight: 700, color: '#c9a84c', lineHeight: 1 }}>{s.v}</div>
                    <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.38)', letterSpacing: '0.07em', textTransform: 'uppercase', marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Search box (only for logged-out) */}
            {!user && (
              <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)', borderRadius: 24, padding: 36, border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 40px 80px rgba(0,0,0,0.4)' }}>
                <h3 style={{ fontFamily: '"Playfair Display",serif', color: 'white', fontSize: '1.4rem', fontWeight: 600, marginBottom: 6 }}>Find Salons Near You</h3>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: 28 }}>Search real salons from OpenStreetMap</p>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>Your City or Area</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>📍</span>
                    <input value={loc} onChange={e => setLoc(e.target.value)}
                      placeholder="e.g. Chirala, Hyderabad, Mumbai..."
                      onKeyDown={e => e.key === 'Enter' && handleFind()}
                      style={{ width: '100%', padding: '13px 14px 13px 42px', borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.08)', color: 'white', fontSize: '0.95rem', fontFamily: '"DM Sans",sans-serif', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                </div>

                <button onClick={handleFind} disabled={finding} style={{ width: '100%', ...btnGold, justifyContent: 'center', padding: '14px', fontSize: '1rem', borderRadius: 12 }}>
                  {finding ? '⟳ Searching...' : '🔍 Search Salons'}
                </button>

                <div style={{ marginTop: 20, padding: '14px 16px', background: 'rgba(201,168,76,0.08)', borderRadius: 10, border: '1px solid rgba(201,168,76,0.2)' }}>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>
                    💡 Already have an account? <Link to="/login" style={{ color: '#c9a84c', textDecoration: 'none', fontWeight: 600 }}>Sign in</Link> to access full features including AI matching and booking history.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════ FEATURES (no redirect) ══════════════ */}
      <section style={{ padding: '96px 32px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <span style={{ display: 'inline-block', background: 'linear-gradient(135deg,#fdf3d7,#f5e4a8)', color: '#9a7535', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '6px 18px', borderRadius: 99, marginBottom: 16 }}>
            Why SmartSalon
          </span>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 700, color: '#1a1a2e', lineHeight: 1.15 }}>
            Everything you need,<br /><span style={{ color: '#c9a84c' }}>nothing you don't</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 24 }}>
          {FEATURES.map((f) => (
            /* NOTE: No Link wrapper — cards are purely informational */
            <div key={f.title} style={{
              background: 'white', borderRadius: 22, padding: '32px 28px',
              border: '1px solid #f0ede8', boxShadow: '0 2px 20px rgba(0,0,0,0.05)',
              transition: 'all 0.3s ease', cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 24px 48px rgba(0,0,0,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)' }}>
              <div style={{ width: 60, height: 60, borderRadius: 18, background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.7rem', marginBottom: 22, boxShadow: `0 8px 20px ${f.accent}22` }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.15rem', fontWeight: 700, color: '#1a1a2e', marginBottom: 10 }}>{f.title}</h3>
              <p style={{ color: '#7a7a8c', fontSize: '0.9rem', lineHeight: 1.75 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ HOW IT WORKS ══════════════ */}
      <section style={{ background: 'linear-gradient(145deg,#1a1a2e,#16213e)', padding: '96px 32px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(to right,transparent,rgba(201,168,76,0.4),transparent)' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ display: 'inline-block', background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '6px 18px', borderRadius: 99, marginBottom: 20 }}>
            Simple Process
          </span>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: 64 }}>
            Booked in 3 easy steps
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 0 }}>
            {STEPS.map((s, i) => (
              <div key={s.n} style={{ padding: '32px 28px', borderRight: i < STEPS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none', position: 'relative' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', margin: '0 auto 20px' }}>
                  {s.icon}
                </div>
                <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '2.8rem', fontWeight: 700, color: 'rgba(201,168,76,0.15)', position: 'absolute', top: 20, right: 20, lineHeight: 1 }}>{s.n}</div>
                <h3 style={{ color: 'white', fontWeight: 600, fontSize: '1rem', marginBottom: 10 }}>{s.t}</h3>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', lineHeight: 1.65 }}>{s.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 56 }}>
            <Link to={user ? '/salons' : '/register'} style={{ textDecoration: 'none' }}>
              <button style={{ ...btnGold, padding: '15px 40px', fontSize: '1rem', borderRadius: 12 }}>
                {user ? 'Browse Salons →' : 'Get Started Free →'}
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer style={{ background: '#0d0d1a', padding: '32px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#c9a84c,#9a7535)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>✂️</div>
          <span style={{ fontFamily: '"Playfair Display",serif', fontSize: '1rem', fontWeight: 700, color: 'white' }}>Smart<span style={{ color: '#c9a84c' }}>Salon</span></span>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem' }}>© 2026 SmartSalon · Powered by OpenStreetMap · No API key needed</p>
      </footer>
    </div>
  )
}

const btnGold = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '13px 30px', borderRadius: 10, border: 'none', cursor: 'pointer',
  fontWeight: 600, fontSize: '0.95rem', color: 'white', fontFamily: '"DM Sans",sans-serif',
  background: 'linear-gradient(135deg,#c9a84c,#9a7535)',
  boxShadow: '0 6px 20px rgba(201,168,76,0.4)', transition: 'all 0.2s',
}

const btnGhost = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '13px 30px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.2)', cursor: 'pointer',
  fontWeight: 600, fontSize: '0.95rem', color: 'rgba(255,255,255,0.8)', fontFamily: '"DM Sans",sans-serif',
  background: 'rgba(255,255,255,0.06)', transition: 'all 0.2s',
}