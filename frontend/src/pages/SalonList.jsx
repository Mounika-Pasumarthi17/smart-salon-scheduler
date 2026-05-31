// import { useState, useEffect, useCallback, useRef } from 'react'
// import { useSearchParams, Link } from 'react-router-dom'
// import { getSalons, syncSalons } from '../services/salonService'
// import SalonCard from '../components/salon/SalonCard'
// import SalonMap  from '../components/salon/SalonMap'
// import Spinner   from '../components/common/Spinner'

// const SERVICE_TAGS = [
//   { label: 'All',        value: '' },
//   { label: '✂️ Haircut',   value: 'Haircut' },
//   { label: '🎨 Coloring',  value: 'Coloring' },
//   { label: '✨ Highlights',value: 'Highlights' },
//   { label: '💨 Blowout',   value: 'Blowout' },
//   { label: '💍 Bridal',    value: 'Bridal' },
//   { label: '💅 Manicure',  value: 'Manicure' },
//   { label: '🧖 Facial',    value: 'Facial' },
//   { label: '🌿 Keratin',   value: 'Keratin' },
// ]

// export default function SalonList({ onToast }) {
//   const [searchParams] = useSearchParams()
//   const initLocation   = searchParams.get('location') || ''

//   const [allSalons,  setAllSalons]  = useState([])
//   const [salons,     setSalons]     = useState([])
//   const [loading,    setLoading]    = useState(true)
//   const [syncing,    setSyncing]    = useState(false)
//   const [showMap,    setShowMap]    = useState(false)
//   const [nameSearch, setNameSearch] = useState('')
//   const [ordering,   setOrdering]   = useState('-rating')
//   const [location,   setLocation]   = useState(initLocation || 'Chirala Andhra Pradesh')
//   const [radius,     setRadius]     = useState(10000)
//   const [activeTag,  setActiveTag]  = useState('')
//   const [syncMsg,    setSyncMsg]    = useState('')
//   const hasSynced                   = useRef(false)

//   /* ── load from DB ── */
//   const loadSalons = useCallback(() => {
//     setLoading(true)
//     getSalons({ search: nameSearch, ordering })
//       .then(r => {
//         const list = r.data.results || r.data
//         setAllSalons(list)
//         setSalons(list)
//       })
//       .catch(() => onToast?.('Failed to load salons', 'error'))
//       .finally(() => setLoading(false))
//   }, [nameSearch, ordering])

//   useEffect(() => { loadSalons() }, [loadSalons])

//   /* ── auto-sync if location param from Home ── */
//   useEffect(() => {
//     if (initLocation && !hasSynced.current) {
//       hasSynced.current = true
//       handleSync(initLocation)
//     }
//   }, [])

//   /* ── filter by service tag ── */
//   useEffect(() => {
//     if (!activeTag) {
//       setSalons(allSalons)
//       return
//     }
//     // Filter salons whose practitioners have the matching specialty
//     const filtered = allSalons.filter(salon => {
//       const practitioners = salon.practitioners || []
//       return practitioners.some(p =>
//         (p.specialties || []).some(s => s.toLowerCase().includes(activeTag.toLowerCase()))
//       )
//     })
//     setSalons(filtered)
//   }, [activeTag, allSalons])

//   /* ── sync from OSM for a given location ── */
//   const handleSync = async (loc = location) => {
//     if (!loc.trim()) return
//     setSyncing(true)
//     setSyncMsg(`Fetching salons near "${loc}"...`)
//     try {
//       const r   = await syncSalons(loc.trim(), radius)
//       const cnt = r.data.count || 0
//       setSyncMsg(cnt > 0 ? `✓ Found ${cnt} salons near "${loc}"` : `No new salons found near "${loc}". Showing existing data.`)
//       onToast?.(cnt > 0 ? `Loaded ${cnt} salons` : 'No new salons from OSM')
//       loadSalons()
//     } catch {
//       setSyncMsg('OSM unavailable. Showing existing salons.')
//       onToast?.('OSM fetch failed — showing database salons', 'warning')
//       loadSalons()
//     } finally { setSyncing(false) }
//   }

//   const visibleCount = salons.length

//   return (
//     <div style={{ background: '#faf9f6', minHeight: '100vh', fontFamily: '"DM Sans",sans-serif' }}>

//       {/* ══ HEADER ══ */}
//       <div style={{ background: 'linear-gradient(145deg,#0d0d1a,#1a1a2e,#16213e)', padding: '56px 32px 64px', position: 'relative', overflow: 'hidden' }}>
//         <div style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,76,0.1) 0%,transparent 65%)', pointerEvents: 'none' }} />

//         <div style={{ maxWidth: 1100, margin: '0 auto' }}>
//           <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 99, padding: '5px 16px', marginBottom: 16 }}>
//             <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c9a84c' }}>Discover</span>
//           </div>
//           <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.8rem,4vw,3rem)', fontWeight: 700, color: 'white', marginBottom: 8 }}>Find Your Perfect Salon</h1>
//           <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: 32, fontSize: '0.95rem' }}>Real salons from OpenStreetMap — search by your city or area.</p>

//           {/* Location search bar */}
//           <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 18, padding: '20px 24px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
//             <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>Search by location</p>
//             <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'stretch' }}>
//               <div style={{ flex: 2, minWidth: 220, position: 'relative' }}>
//                 <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}>📍</span>
//                 <input
//                   value={location}
//                   onChange={e => setLocation(e.target.value)}
//                   placeholder="City or area "
//                   onKeyDown={e => e.key === 'Enter' && handleSync()}
//                   style={{ width: '100%', padding: '12px 14px 12px 40px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.09)', color: 'white', fontSize: '0.9rem', fontFamily: '"DM Sans",sans-serif', outline: 'none', boxSizing: 'border-box' }}
//                 />
//               </div>
//               <select value={radius} onChange={e => setRadius(Number(e.target.value))}
//                 style={{ padding: '12px 14px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.09)', color: 'white', fontSize: '0.875rem', cursor: 'pointer', outline: 'none', fontFamily: '"DM Sans",sans-serif' }}>
//                 <option value={5000}  style={{ color: '#1a1a2e', background: 'white' }}>5 km</option>
//                 <option value={10000} style={{ color: '#1a1a2e', background: 'white' }}>10 km</option>
//                 <option value={25000} style={{ color: '#1a1a2e', background: 'white' }}>25 km</option>
//                 <option value={50000} style={{ color: '#1a1a2e', background: 'white' }}>50 km</option>
//               </select>
//               <button onClick={() => handleSync()} disabled={syncing}
//                 style={{ padding: '12px 26px', borderRadius: 10, border: 'none', cursor: syncing ? 'not-allowed' : 'pointer', fontWeight: 600, fontSize: '0.9rem', color: 'white', fontFamily: '"DM Sans",sans-serif', whiteSpace: 'nowrap', background: syncing ? 'rgba(201,168,76,0.5)' : 'linear-gradient(135deg,#c9a84c,#9a7535)', boxShadow: syncing ? 'none' : '0 4px 16px rgba(201,168,76,0.4)', transition: 'all 0.2s' }}>
//                 {syncing ? '⟳ Searching...' : '🔍 Search'}
//               </button>
//               <button onClick={() => setShowMap(m => !m)}
//                 style={{ padding: '12px 20px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.15)', background: showMap ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.07)', color: showMap ? '#c9a84c' : 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '0.875rem', fontFamily: '"DM Sans",sans-serif', transition: 'all 0.2s' }}>
//                 {showMap ? '📋 List' : '🗺 Map'}
//               </button>
//             </div>
//             {syncMsg && (
//               <p style={{ color: syncing ? '#e8c97a' : syncMsg.startsWith('✓') ? '#6ee7b7' : 'rgba(255,255,255,0.45)', fontSize: '0.82rem', marginTop: 10 }}>
//                 {syncMsg}
//               </p>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ══ FILTER BAR ══ */}
//       <div style={{ background: 'white', borderBottom: '1px solid #f0ede8', padding: '14px 32px', position: 'sticky', top: 68, zIndex: 9, boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
//         <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
//           <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
//             <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.9rem' }}>🔍</span>
//             <input value={nameSearch} onChange={e => setNameSearch(e.target.value)}
//               placeholder="Search by salon name..."
//               style={{ width: '100%', padding: '9px 14px 9px 36px', borderRadius: 9, border: '1.5px solid #e8e4df', background: '#faf9f6', fontSize: '0.875rem', fontFamily: '"DM Sans",sans-serif', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
//               onFocus={e => e.target.style.borderColor = '#c9a84c'}
//               onBlur={e => e.target.style.borderColor = '#e8e4df'} />
//           </div>
//           <select value={ordering} onChange={e => setOrdering(e.target.value)}
//             style={{ padding: '9px 14px', borderRadius: 9, border: '1.5px solid #e8e4df', background: '#faf9f6', fontSize: '0.875rem', cursor: 'pointer', outline: 'none', fontFamily: '"DM Sans",sans-serif' }}>
//             <option value="-rating">⭐ Top Rated</option>
//             <option value="name">A → Z</option>
//             <option value="-total_ratings">Most Reviewed</option>
//             <option value="-created_at">Newest</option>
//           </select>
//           <span style={{ color: '#7a7a8c', fontSize: '0.82rem', whiteSpace: 'nowrap', fontWeight: 500 }}>
//             {loading ? '...' : `${visibleCount} salon${visibleCount !== 1 ? 's' : ''}`}
//           </span>
//         </div>
//       </div>

//       {/* ══ MAIN ══ */}
//       <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 32px' }}>

//         {/* Service filter tags */}
//         <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
//           {SERVICE_TAGS.map(t => (
//             <button key={t.value} onClick={() => setActiveTag(t.value === activeTag ? '' : t.value)} style={{
//               padding: '7px 16px', borderRadius: 99, fontSize: '0.82rem', fontWeight: 500,
//               cursor: 'pointer', border: '1.5px solid', transition: 'all 0.15s',
//               fontFamily: '"DM Sans",sans-serif',
//               background:  (activeTag === t.value) ? '#1a1a2e' : 'white',
//               borderColor: (activeTag === t.value) ? '#1a1a2e' : '#e8e4df',
//               color:       (activeTag === t.value) ? 'white'   : '#7a7a8c',
//               boxShadow:   (activeTag === t.value) ? '0 4px 12px rgba(26,26,46,0.2)' : 'none',
//             }}>
//               {t.label}
//             </button>
//           ))}
//           {activeTag && (
//             <button onClick={() => setActiveTag('')} style={{ padding: '7px 14px', borderRadius: 99, fontSize: '0.78rem', fontWeight: 500, cursor: 'pointer', border: '1.5px solid #fca5a5', color: '#b91c1c', background: '#fde8e8', fontFamily: '"DM Sans",sans-serif' }}>
//               ✕ Clear filter
//             </button>
//           )}
//         </div>

//         {/* Active filter notice */}
//         {activeTag && (
//           <div style={{ background: 'linear-gradient(135deg,#fdf3d7,#fef3c7)', border: '1px solid #f5e4a8', borderRadius: 10, padding: '10px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
//             <span style={{ fontSize: '0.85rem' }}>🎯</span>
//             <p style={{ fontSize: '0.85rem', color: '#9a7535', fontWeight: 500 }}>
//               Showing salons with stylists specializing in <strong>{activeTag}</strong> ({visibleCount} found)
//             </p>
//           </div>
//         )}

//         {/* Map */}
//         {showMap && (
//           <div style={{ marginBottom: 28, borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', height: 420 }}>
//             <SalonMap salons={salons} />
//           </div>
//         )}

//         {/* Syncing banner */}
//         {syncing && (
//           <div style={{ background: 'linear-gradient(135deg,#fdf3d7,#fef9ec)', border: '1px solid #f5e4a8', borderRadius: 12, padding: '14px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
//             <div style={{ width: 20, height: 20, border: '2px solid #f5e4a8', borderTopColor: '#c9a84c', borderRadius: '50%', animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />
//             <div>
//               <p style={{ fontWeight: 600, color: '#9a7535', fontSize: '0.875rem' }}>Fetching salons from OpenStreetMap near <strong>{location}</strong></p>
//               <p style={{ color: '#c9a84c', fontSize: '0.8rem', marginTop: 2 }}>This may take 10–30 seconds...</p>
//             </div>
//           </div>
//         )}

//         {/* Grid */}
//         {loading ? (
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 }}>
//             {[1,2,3,4,5,6].map(i => (
//               <div key={i} style={{ height: 300, borderRadius: 20, background: 'linear-gradient(90deg,#f0ede8 25%,#faf9f6 50%,#f0ede8 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s infinite' }} />
//             ))}
//           </div>
//         ) : salons.length > 0 ? (
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 }}>
//             {salons.map((s, i) => (
//               <div key={s.id} style={{ opacity: 0, animation: `fadeUp 0.4s ease ${i * 0.04}s forwards` }}>
//                 <SalonCard salon={s} activeService={activeTag} />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div style={{ textAlign: 'center', padding: '80px 0' }}>
//             <div style={{ fontSize: '4rem', marginBottom: 20 }}>✂️</div>
//             <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.5rem', marginBottom: 12, color: '#1a1a2e' }}>No salons found</h3>
//             <p style={{ color: '#7a7a8c', marginBottom: 28, maxWidth: 400, margin: '0 auto 28px', lineHeight: 1.65 }}>
//               {activeTag
//                 ? `No salons found with "${activeTag}" specialists. Try a different service or clear the filter.`
//                 : 'Enter your city above and click Search to load real salons near you.'}
//             </p>
//             <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
//               {activeTag ? (
//                 <button onClick={() => setActiveTag('')} style={{ padding: '12px 24px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 600, color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily: '"DM Sans",sans-serif' }}>
//                   Clear Filter
//                 </button>
//               ) : (
//                 <button onClick={() => handleSync()} disabled={syncing} style={{ padding: '12px 28px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 600, color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily: '"DM Sans",sans-serif' }}>
//                   {syncing ? 'Searching...' : '🗺 Search OpenStreetMap'}
//                 </button>
//               )}
//             </div>
//             <p style={{ color: '#7a7a8c', fontSize: '0.8rem', marginTop: 20 }}>
//               Or run: <code style={{ background: '#f0ede8', padding: '2px 8px', borderRadius: 4 }}>python manage.py seed_salons --demo</code>
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }




















import { useState, useEffect, useCallback, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getSalons, syncSalons } from '../services/salonService'
import SalonCard from '../components/salon/SalonCard'
import SalonMap  from '../components/salon/SalonMap'
import Spinner   from '../components/common/Spinner'

const TAGS = [
  { label: 'All',          value: '' },
  { label: '✂️ Haircut',    value: 'Haircut' },
  { label: '🎨 Coloring',   value: 'Coloring' },
  { label: '✨ Highlights', value: 'Highlights' },
  { label: '💨 Blowout',    value: 'Blowout' },
  { label: '💍 Bridal',     value: 'Bridal' },
  { label: '💅 Manicure',   value: 'Manicure' },
  { label: '🧖 Facial',     value: 'Facial' },
  { label: '🌿 Keratin',    value: 'Keratin' },
]

export default function SalonList({ onToast }) {
  const [searchParams]                  = useSearchParams()
  const initLoc                         = searchParams.get('location') || ''
  const [salons,      setSalons]        = useState([])
  const [loading,     setLoading]       = useState(true)
  const [syncing,     setSyncing]       = useState(false)
  const [showMap,     setShowMap]       = useState(false)
  const [nameSearch,  setNameSearch]    = useState('')
  const [ordering,    setOrdering]      = useState('-rating')
  const [location,    setLocation]      = useState(initLoc || '')
  const [radius,      setRadius]        = useState(10000)
  const [activeTag,   setActiveTag]     = useState('')
  const [syncMsg,     setSyncMsg]       = useState('')
  const [currentCity, setCurrentCity]   = useState(initLoc || '')
  const hasSynced                       = useRef(false)

  /* ── Load salons for current city ── */
  const loadSalons = useCallback((city = currentCity) => {
    setLoading(true)
    const params = { search: nameSearch, ordering }
    if (city) params.location_filter = city  // sends ?location_filter=Hyderabad
    getSalons(params)
      .then(r => setSalons(r.data.results || r.data))
      .catch(() => onToast?.('Failed to load salons', 'error'))
      .finally(() => setLoading(false))
  }, [nameSearch, ordering, currentCity])

  useEffect(() => { loadSalons() }, [loadSalons])

  /* ── Auto-sync if location came from Home page ── */
  useEffect(() => {
    if (initLoc && !hasSynced.current) {
      hasSynced.current = true
      handleSync(initLoc)
    }
  }, [])

  /* ── Sync from OSM → save to DB → reload for that city ── */
  const handleSync = async (loc = location) => {
    const trimmedLoc = loc.trim()
    if (!trimmedLoc) return
    setSyncing(true)
    setSyncMsg(`Fetching salons near "${trimmedLoc}"...`)
    setCurrentCity(trimmedLoc)   // update current city for filtering

    try {
      const r   = await syncSalons(trimmedLoc, radius)
      const cnt = r.data.count || 0
      setSyncMsg(cnt > 0
        ? `✓ Found ${cnt} salons near "${trimmedLoc}"`
        : `No new salons found. Showing existing data for "${trimmedLoc}".`)
      onToast?.(cnt > 0 ? `Loaded ${cnt} salons near ${trimmedLoc}` : 'No new salons found')
      loadSalons(trimmedLoc)
    } catch {
      setSyncMsg('Search failed. Showing existing salons.')
      loadSalons(trimmedLoc)
    } finally {
      setSyncing(false)
    }
  }

  /* ── Tag filter (client-side by practitioner specialties) ── */
  const displaySalons = activeTag
    ? salons.filter(s => {
        const practitioners = s.practitioners || []
        return practitioners.some(p =>
          (p.specialties || []).some(sp => sp.toLowerCase().includes(activeTag.toLowerCase()))
        )
      })
    : salons

  return (
    <div style={S.page}>

      {/* ══ HEADER ══ */}
      <div style={S.header}>
        <div style={S.headerInner}>
          <div style={S.pill}>Discover</div>
          <h1 style={S.h1}>Find Your Perfect Salon</h1>
          <p style={S.subtitle}>Real salons from OpenStreetMap — search by your city.</p>

          {/* Search bar */}
          <div style={S.searchBox}>
            <p style={S.searchLabel}>Search by location</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'stretch' }}>
              <div style={{ flex: 2, minWidth: 220, position: 'relative' }}>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: '1rem', pointerEvents: 'none' }}>📍</span>
                <input value={location} onChange={e => setLocation(e.target.value)}
                  placeholder="City or area (e.g. Hyderabad, Mumbai, Delhi...)"
                  onKeyDown={e => e.key === 'Enter' && handleSync()}
                  style={S.locationInput} />
              </div>
              <select value={radius} onChange={e => setRadius(Number(e.target.value))} style={S.radiusSelect}>
                <option value={5000}>5 km</option>
                <option value={10000}>10 km</option>
                <option value={25000}>25 km</option>
                <option value={50000}>50 km</option>
              </select>
              <button onClick={() => handleSync()} disabled={syncing} style={syncing ? { ...S.searchBtn, opacity: 0.6 } : S.searchBtn}>
                {syncing
                  ? <><span style={S.btnSpinner} /> Searching...</>
                  : '🔍 Search'}
              </button>
              <button onClick={() => setShowMap(m => !m)} style={showMap ? { ...S.mapBtn, background: 'rgba(201,168,76,0.2)', borderColor: '#c9a84c', color: '#c9a84c' } : S.mapBtn}>
                {showMap ? '📋 List' : '🗺 Map'}
              </button>
            </div>
            {syncMsg && (
              <p style={{ color: syncing ? '#e8c97a' : syncMsg.startsWith('✓') ? '#6ee7b7' : 'rgba(255,255,255,0.5)', fontSize: '0.82rem', marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                {syncing && <span style={S.btnSpinner} />} {syncMsg}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ══ FILTER BAR ══ */}
      <div style={S.filterBar}>
        <div style={S.filterInner}>
          <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.85rem', color: '#7a7a8c' }}>🔍</span>
            <input value={nameSearch} onChange={e => setNameSearch(e.target.value)}
              placeholder="Search by salon name..."
              style={S.nameInput} />
          </div>
          <select value={ordering} onChange={e => setOrdering(e.target.value)} style={S.sortSelect}>
            <option value="-rating">⭐ Top Rated</option>
            <option value="name">A → Z</option>
            <option value="-total_ratings">Most Reviewed</option>
            <option value="-created_at">Newest</option>
          </select>
          {currentCity && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fdf3d7', borderRadius: 99, padding: '5px 12px', border: '1px solid #f5e4a8' }}>
              <span style={{ fontSize: '0.75rem' }}>📍</span>
              <span style={{ fontSize: '0.78rem', color: '#9a7535', fontWeight: 600 }}>{currentCity}</span>
              <button onClick={() => { setCurrentCity(''); setSyncMsg(''); setSalons([]); loadSalons('') }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#c9a84c', fontSize: '0.8rem', padding: 0, marginLeft: 2 }}>×</button>
            </div>
          )}
          <span style={{ color: '#7a7a8c', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
            {loading ? '...' : `${displaySalons.length} salon${displaySalons.length !== 1 ? 's' : ''}`}
          </span>
        </div>
      </div>

      {/* ══ MAIN ══ */}
      <div style={S.main}>

        {/* Service tags */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
          {TAGS.map(t => {
            const sel = activeTag === t.value
            return (
              <button key={t.value} onClick={() => setActiveTag(sel ? '' : t.value)} style={{
                padding: '7px 16px', borderRadius: 99, fontSize: '0.83rem', fontWeight: sel ? 700 : 400,
                cursor: 'pointer', border: '1.5px solid', transition: 'all 0.18s', fontFamily: '"DM Sans",sans-serif',
                background:  sel ? '#1a1a2e' : 'white',
                borderColor: sel ? '#1a1a2e' : '#e8e4df',
                color:       sel ? 'white'   : '#7a7a8c',
                boxShadow:   sel ? '0 4px 14px rgba(26,26,46,0.22)' : 'none',
                transform:   sel ? 'scale(1.04)' : 'scale(1)',
              }}>
                {t.label}
              </button>
            )
          })}
        </div>

        {/* Active tag notice */}
        {activeTag && (
          <div style={{ background: 'linear-gradient(135deg,#fdf3d7,#fef9ec)', border: '1px solid #f5e4a8', borderRadius: 12, padding: '12px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '1rem' }}>🎯</span>
            <p style={{ fontSize: '0.875rem', color: '#9a7535', fontWeight: 500 }}>
              Showing salons with <strong>{activeTag}</strong> specialists ({displaySalons.length} found)
            </p>
            <button onClick={() => setActiveTag('')} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#c9a84c', fontSize: '0.85rem', fontWeight: 600 }}>
              Clear ×
            </button>
          </div>
        )}

        {/* Map */}
        {showMap && (
          <div style={{ marginBottom: 28, borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', height: 420 }}>
            <SalonMap salons={displaySalons} />
          </div>
        )}

        {/* Syncing banner */}
        {syncing && (
          <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#16213e)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 14, padding: '16px 22px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 22, height: 22, border: '2.5px solid rgba(201,168,76,0.3)', borderTopColor: '#c9a84c', borderRadius: '50%', animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />
            <div>
              <p style={{ fontWeight: 600, color: 'white', fontSize: '0.9rem' }}>Searching OpenStreetMap near <span style={{ color: '#c9a84c' }}>{location}</span></p>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', marginTop: 3 }}>Fetching real salon data... this may take 10–30 seconds</p>
            </div>
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div style={S.grid}>
            {[1,2,3,4,5,6].map(i => (
              <div key={i} style={{ height: 300, borderRadius: 20, background: 'linear-gradient(90deg,#f0ede8 25%,#faf9f6 50%,#f0ede8 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
            ))}
          </div>
        ) : displaySalons.length > 0 ? (
          <div style={S.grid}>
            {displaySalons.map((s, i) => (
              <div key={s.id} style={{ opacity: 0, animation: `fadeUp 0.4s ease ${i * 0.05}s forwards` }}>
                <SalonCard salon={s} activeService={activeTag} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState location={currentCity} tag={activeTag} onSearch={() => handleSync()} syncing={syncing} onClearTag={() => setActiveTag('')} />
        )}
      </div>
    </div>
  )
}

function EmptyState({ location, tag, onSearch, syncing, onClearTag }) {
  return (
    <div style={{ textAlign: 'center', padding: '80px 0' }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#fdf3d7,#f5e4a8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 24px' }}>✂️</div>
      <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.5rem', marginBottom: 12, color: '#1a1a2e' }}>
        {tag ? `No "${tag}" specialists found` : 'No salons found'}
      </h3>
      <p style={{ color: '#7a7a8c', marginBottom: 28, maxWidth: 420, margin: '0 auto 28px', lineHeight: 1.65 }}>
        {tag
          ? `Try clearing the filter or searching a larger area.`
          : location
          ? `No salons saved for "${location}" yet. Click Search to fetch from OpenStreetMap.`
          : 'Enter your city above and click Search to load real salons.'}
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        {tag ? (
          <button onClick={onClearTag} style={{ padding: '12px 24px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 600, color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily: '"DM Sans",sans-serif' }}>
            Clear Filter
          </button>
        ) : (
          <button onClick={onSearch} disabled={syncing} style={{ padding: '12px 28px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 600, color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily: '"DM Sans",sans-serif' }}>
            {syncing ? 'Searching...' : '🗺 Search OpenStreetMap'}
          </button>
        )}
      </div>
      <p style={{ color: '#7a7a8c', fontSize: '0.8rem', marginTop: 20 }}>
        Or: <code style={{ background: '#f0ede8', padding: '2px 8px', borderRadius: 4, fontSize: '0.78rem' }}>python manage.py seed_salons --demo</code>
      </p>
    </div>
  )
}

/* ── Styles ── */
const S = {
  page:        { background: '#faf9f6', minHeight: '100vh', fontFamily: '"DM Sans",sans-serif' },
  header:      { background: 'linear-gradient(145deg,#0d0d1a,#1a1a2e,#16213e)', padding: '56px 32px 64px', position: 'relative', overflow: 'hidden' },
  headerInner: { maxWidth: 1100, margin: '0 auto' },
  pill:        { display: 'inline-flex', alignItems: 'center', background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 99, padding: '5px 16px', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 14 },
  h1:          { fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.8rem,4vw,3rem)', fontWeight: 700, color: 'white', marginBottom: 8 },
  subtitle:    { color: 'rgba(255,255,255,0.45)', marginBottom: 32, fontSize: '0.95rem' },
  searchBox:   { background: 'rgba(255,255,255,0.06)', borderRadius: 18, padding: '20px 24px', border: '1px solid rgba(255,255,255,0.1)' },
  searchLabel: { fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 12 },
  locationInput: { width: '100%', padding: '12px 14px 12px 42px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.09)', color: 'white', fontSize: '0.9rem', fontFamily: '"DM Sans",sans-serif', outline: 'none', boxSizing: 'border-box' },
  radiusSelect: { padding: '12px 14px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.09)', color: 'white', fontSize: '0.875rem', cursor: 'pointer', outline: 'none', fontFamily: '"DM Sans",sans-serif' },
  searchBtn:   { padding: '12px 26px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '0.9rem', color: 'white', fontFamily: '"DM Sans",sans-serif', whiteSpace: 'nowrap', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', boxShadow: '0 4px 16px rgba(201,168,76,0.4)', display: 'flex', alignItems: 'center', gap: 8 },
  mapBtn:      { padding: '12px 20px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '0.875rem', fontFamily: '"DM Sans",sans-serif', transition: 'all 0.2s' },
  btnSpinner:  { width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block', flexShrink: 0 },
  filterBar:   { background: 'white', borderBottom: '1px solid #f0ede8', padding: '14px 32px', position: 'sticky', top: 68, zIndex: 9, boxShadow: '0 4px 16px rgba(0,0,0,0.04)' },
  filterInner: { maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' },
  nameInput:   { width: '100%', padding: '9px 14px 9px 36px', borderRadius: 9, border: '1.5px solid #e8e4df', background: '#faf9f6', fontSize: '0.875rem', fontFamily: '"DM Sans",sans-serif', outline: 'none', boxSizing: 'border-box' },
  sortSelect:  { padding: '9px 14px', borderRadius: 9, border: '1.5px solid #e8e4df', background: '#faf9f6', fontSize: '0.875rem', cursor: 'pointer', outline: 'none', fontFamily: '"DM Sans",sans-serif' },
  main:        { maxWidth: 1100, margin: '0 auto', padding: '28px 32px' },
  grid:        { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 },
}