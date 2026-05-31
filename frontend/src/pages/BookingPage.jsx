// // import { useState, useEffect } from 'react'
// // import { useParams, useNavigate } from 'react-router-dom'
// // import api from '../services/api'
// // import { getSlots, holdSlot, getServices } from '../services/bookingService'
// // import TimeSlotPicker from '../components/booking/TimeSlotPicker'
// // import ServiceSelector from '../components/booking/ServiceSelector'
// // import BookingSummary from '../components/booking/BookingSummary'
// // import Spinner from '../components/common/Spinner'
// // import { toDateInputValue } from '../utils/dateUtils'

// // export default function BookingPage() {
// //   const { practitionerId } = useParams()
// //   const navigate = useNavigate()

// //   const [practitioner, setPractitioner] = useState(null)
// //   const [services,     setServices]     = useState([])
// //   const [slots,        setSlots]        = useState([])
// //   const [selectedDate, setSelectedDate] = useState(toDateInputValue())
// //   const [selectedSlot, setSelectedSlot] = useState(null)
// //   const [selectedSvc,  setSelectedSvc]  = useState(null)
// //   const [loading,      setLoading]      = useState(true)
// //   const [slotsLoading, setSlotsLoading] = useState(false)
// //   const [error,        setError]        = useState('')

// //   useEffect(() => {
// //     Promise.all([
// //       api.get(`/practitioners/${practitionerId}/`),
// //       getServices(null),
// //     ]).then(([pRes, sRes]) => {
// //       setPractitioner(pRes.data)
// //       setServices(sRes.data.results || sRes.data)
// //     }).finally(() => setLoading(false))
// //   }, [practitionerId])

// //   useEffect(() => {
// //     if (!selectedDate) return
// //     setSlotsLoading(true)
// //     getSlots(practitionerId, selectedDate)
// //       .then(res => setSlots(res.data.slots || []))
// //       .finally(() => setSlotsLoading(false))
// //   }, [practitionerId, selectedDate])

// //   const handleHold = async () => {
// //     if (!selectedSlot) return setError('Please select a time slot.')
// //     setError('')
// //     try {
// //       const res = await holdSlot({
// //         practitioner_id: parseInt(practitionerId),
// //         slot_start:      selectedSlot.start,
// //         slot_end:        selectedSlot.end,
// //         service_id:      selectedSvc?.id || null,
// //       })
// //       navigate(`/confirmation/${res.data.booking.id}`)
// //     } catch (err) {
// //       setError(err.response?.data?.error || 'Slot is no longer available. Please pick another.')
// //     }
// //   }

// //   if (loading) return <Spinner />

// //   return (
// //     <div className="max-w-4xl mx-auto px-4 py-10">
// //       <h1 className="text-2xl font-bold mb-1">Book Appointment</h1>
// //       {practitioner && (
// //         <p className="text-gray-500 mb-8">
// //           with {practitioner.user?.full_name} · {practitioner.salon_name}
// //         </p>
// //       )}

// //       <div className="grid md:grid-cols-3 gap-8">
// //         <div className="md:col-span-2 space-y-8">
// //           {services.length > 0 && (
// //             <section>
// //               <h2 className="font-semibold text-gray-800 mb-3">1. Select Service</h2>
// //               <ServiceSelector
// //                 services={services}
// //                 selectedService={selectedSvc}
// //                 onSelect={setSelectedSvc}
// //               />
// //             </section>
// //           )}

// //           <section>
// //             <h2 className="font-semibold text-gray-800 mb-3">2. Pick a Date</h2>
// //             <input
// //               type="date"
// //               className="input w-48"
// //               value={selectedDate}
// //               min={toDateInputValue()}
// //               onChange={e => { setSelectedDate(e.target.value); setSelectedSlot(null) }}
// //             />
// //           </section>

// //           <section>
// //             <h2 className="font-semibold text-gray-800 mb-3">3. Choose a Time</h2>
// //             {slotsLoading ? <Spinner size="sm" /> : (
// //               <TimeSlotPicker
// //                 slots={slots}
// //                 selectedSlot={selectedSlot}
// //                 onSelect={setSelectedSlot}
// //               />
// //             )}
// //           </section>
// //         </div>

// //         <div className="space-y-4">
// //           <BookingSummary
// //             practitioner={practitioner}
// //             service={selectedSvc}
// //             slot={selectedSlot}
// //           />
// //           {error && <p className="text-red-500 text-sm">{error}</p>}
// //           <button
// //             onClick={handleHold}
// //             disabled={!selectedSlot}
// //             className="btn-primary w-full"
// //           >
// //             Hold Slot & Pay
// //           </button>
// //           <p className="text-xs text-gray-400 text-center">
// //             Slot held for 10 minutes while you complete payment.
// //           </p>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }


// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import api from '../services/api'
// import { getSlots, holdSlot, getServices } from '../services/bookingService'
// import { getPractitioner } from '../services/practitionerService'
// import TimeSlotPicker from '../components/booking/TimeSlotPicker'
// import ServiceSelector from '../components/booking/ServiceSelector'
// import BookingSummary from '../components/booking/BookingSummary'
// import Spinner from '../components/common/Spinner'
// import { toDateInputValue } from '../utils/dateUtils'

// const STEPS = ['Service', 'Date & Time', 'Confirm']

// export default function BookingPage() {
//   const { practitionerId } = useParams()
//   const navigate           = useNavigate()

//   const [step,         setStep]         = useState(0)
//   const [practitioner, setPractitioner] = useState(null)
//   const [services,     setServices]     = useState([])
//   const [slots,        setSlots]        = useState([])
//   const [selectedDate, setSelectedDate] = useState(toDateInputValue())
//   const [selectedSlot, setSelectedSlot] = useState(null)
//   const [selectedSvc,  setSelectedSvc]  = useState(null)
//   const [notes,        setNotes]        = useState('')
//   const [loading,      setLoading]      = useState(true)
//   const [slotsLoading, setSlotsLoading] = useState(false)
//   const [holding,      setHolding]      = useState(false)
//   const [error,        setError]        = useState('')

//   useEffect(() => {
//     Promise.all([
//       getPractitioner(practitionerId),
//       getServices(null),
//     ]).then(([pRes, sRes]) => {
//       setPractitioner(pRes.data)
//       const svcList = sRes.data.results || sRes.data
//       const filtered = pRes.data.salon
//         ? svcList.filter(s => !s.salon || s.salon === pRes.data.salon)
//         : svcList
//       setServices(filtered.length ? filtered : svcList)
//     }).finally(() => setLoading(false))
//   }, [practitionerId])

//   useEffect(() => {
//     if (!selectedDate) return
//     setSlotsLoading(true)
//     getSlots(practitionerId, selectedDate)
//       .then(res => setSlots(res.data.slots || []))
//       .finally(() => setSlotsLoading(false))
//   }, [practitionerId, selectedDate])

//   const handleHold = async () => {
//     if (!selectedSlot) return setError('Please select a time slot.')
//     setHolding(true); setError('')
//     try {
//       const res = await holdSlot({
//         practitioner_id: parseInt(practitionerId),
//         slot_start:      selectedSlot.start,
//         slot_end:        selectedSlot.end,
//         service_id:      selectedSvc?.id || null,
//         notes,
//       })
//       navigate(`/confirmation/${res.data.booking.id}`)
//     } catch (err) {
//       setError(err.response?.data?.error || 'Slot taken. Please pick another time.')
//     } finally { setHolding(false) }
//   }

//   const canNextStep1 = step === 0 && (services.length === 0 || selectedSvc)
//   const canNextStep2 = step === 1 && selectedSlot

//   if (loading) return <Spinner label="Loading..." />

//   return (
//     <div style={{ background: 'var(--soft-white)', minHeight: '100vh' }}>

//       {/* Header */}
//       <div style={{ background: 'linear-gradient(160deg,#1a1a2e,#16213e)', padding: '32px 24px' }}>
//         <div style={{ maxWidth: 900, margin: '0 auto' }}>
//           <button onClick={() => navigate(-1)} style={{
//             background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
//             color: 'white', borderRadius: 8, padding: '7px 14px', cursor: 'pointer',
//             fontSize: '0.85rem', marginBottom: 20, fontFamily: '"DM Sans",sans-serif',
//           }}>← Back</button>

//           {practitioner && (
//             <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
//               <div style={{
//                 width: 56, height: 56, borderRadius: '50%',
//                 background: 'linear-gradient(135deg,#fdf3d7,#e8c97a)',
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 fontFamily: '"Playfair Display",serif', fontSize: '1.4rem',
//                 fontWeight: 700, color: '#9a7535', flexShrink: 0,
//               }}>
//                 {practitioner.user?.first_name?.[0] || 'S'}
//               </div>
//               <div>
//                 <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.4rem',
//                              fontWeight: 700, color: 'white', marginBottom: 4 }}>
//                   Book with {practitioner.user?.full_name}
//                 </h1>
//                 <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem' }}>
//                   {practitioner.salon_name} · ★ {parseFloat(practitioner.rating||0).toFixed(1)}
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Step indicator */}
//           <div style={{ display: 'flex', gap: 0 }}>
//             {STEPS.map((s, i) => (
//               <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
//                 <div style={{
//                   width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   fontSize: '0.75rem', fontWeight: 700,
//                   background: i <= step ? '#c9a84c' : 'rgba(255,255,255,0.15)',
//                   color: i <= step ? 'white' : 'rgba(255,255,255,0.4)',
//                   transition: 'all 0.3s',
//                 }}>{i + 1}</div>
//                 <span style={{ marginLeft: 8, fontSize: '0.8rem', fontWeight: i === step ? 600 : 400,
//                                color: i === step ? 'white' : 'rgba(255,255,255,0.45)' }}>{s}</span>
//                 {i < STEPS.length - 1 && (
//                   <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.15)',
//                                 margin: '0 12px' }} />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Body */}
//       <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'start' }}>

//           {/* Main step panel */}
//           <div style={{ background: 'white', borderRadius: 20, padding: 28,
//                         border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>

//             {/* Step 0 — Service */}
//             {step === 0 && (
//               <div>
//                 <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.2rem',
//                              fontWeight: 600, marginBottom: 6 }}>Choose a Service</h2>
//                 <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 20 }}>
//                   Select the service you'd like to book.
//                 </p>
//                 {services.length === 0 ? (
//                   <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
//                     <p style={{ marginBottom: 16 }}>No services listed — you can book directly.</p>
//                     <button onClick={() => setStep(1)} className="btn-primary">
//                       Continue to Date & Time →
//                     </button>
//                   </div>
//                 ) : (
//                   <>
//                     <ServiceSelector services={services} selectedService={selectedSvc} onSelect={setSelectedSvc} />
//                     <button onClick={() => setStep(1)} disabled={!selectedSvc}
//                       className="btn-primary" style={{ marginTop: 24, width: '100%', padding: '13px' }}>
//                       Continue to Date & Time →
//                     </button>
//                   </>
//                 )}
//               </div>
//             )}

//             {/* Step 1 — Date & Time */}
//             {step === 1 && (
//               <div>
//                 <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.2rem',
//                              fontWeight: 600, marginBottom: 6 }}>Pick a Date & Time</h2>
//                 <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 24 }}>
//                   Choose from available 30-minute slots.
//                 </p>

//                 {/* Date picker */}
//                 <div style={{ marginBottom: 24 }}>
//                   <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)',
//                                   letterSpacing: '0.06em', textTransform: 'uppercase',
//                                   display: 'block', marginBottom: 8 }}>Date</label>
//                   <input type="date" className="input" style={{ maxWidth: 200 }}
//                     value={selectedDate} min={toDateInputValue()}
//                     onChange={e => { setSelectedDate(e.target.value); setSelectedSlot(null) }} />
//                 </div>

//                 {/* Slot picker */}
//                 <div>
//                   <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)',
//                                   letterSpacing: '0.06em', textTransform: 'uppercase',
//                                   display: 'block', marginBottom: 10 }}>Available Times</label>
//                   {slotsLoading
//                     ? <Spinner size="sm" label="Loading slots..." />
//                     : <TimeSlotPicker slots={slots} selectedSlot={selectedSlot} onSelect={setSelectedSlot} />}
//                 </div>

//                 <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
//                   <button onClick={() => setStep(0)} className="btn-secondary" style={{ flex: 1 }}>
//                     ← Back
//                   </button>
//                   <button onClick={() => setStep(2)} disabled={!selectedSlot}
//                     className="btn-primary" style={{ flex: 2, padding: '13px' }}>
//                     Review Booking →
//                   </button>
//                 </div>
//               </div>
//             )}

//             {/* Step 2 — Confirm */}
//             {step === 2 && (
//               <div>
//                 <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.2rem',
//                              fontWeight: 600, marginBottom: 6 }}>Confirm & Pay</h2>
//                 <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 24 }}>
//                   Review your booking details before proceeding to payment.
//                 </p>

//                 <BookingSummary practitioner={practitioner} service={selectedSvc} slot={selectedSlot} />

//                 {/* Notes */}
//                 <div style={{ marginTop: 20 }}>
//                   <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)',
//                                   letterSpacing: '0.06em', textTransform: 'uppercase',
//                                   display: 'block', marginBottom: 8 }}>Notes (optional)</label>
//                   <textarea value={notes} onChange={e => setNotes(e.target.value)}
//                     placeholder="Any special requests or instructions..."
//                     className="input" rows={3}
//                     style={{ resize: 'vertical', fontFamily: '"DM Sans",sans-serif' }} />
//                 </div>

//                 {error && (
//                   <div style={{ background: '#fde8e8', border: '1px solid #fca5a5',
//                                 borderRadius: 10, padding: '12px 16px', marginTop: 16,
//                                 color: '#b91c1c', fontSize: '0.875rem' }}>
//                     ⚠ {error}
//                   </div>
//                 )}

//                 {/* Hold notice */}
//                 <div style={{ background: '#fdf3d7', border: '1px solid #f5e4a8',
//                               borderRadius: 10, padding: '12px 16px', marginTop: 16,
//                               display: 'flex', gap: 8, alignItems: 'center' }}>
//                   <span>⏳</span>
//                   <p style={{ fontSize: '0.8rem', color: '#9a7535' }}>
//                     Your slot will be held for <strong>10 minutes</strong> while you complete payment.
//                   </p>
//                 </div>

//                 <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
//                   <button onClick={() => setStep(1)} className="btn-secondary" style={{ flex: 1 }}>
//                     ← Back
//                   </button>
//                   <button onClick={handleHold} disabled={holding}
//                     className="btn-primary" style={{ flex: 2, padding: '13px' }}>
//                     {holding ? 'Holding slot...' : '🔒 Hold Slot & Pay'}
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Sidebar summary */}
//           <div style={{ position: 'sticky', top: 90 }}>
//             <BookingSummary practitioner={practitioner} service={selectedSvc} slot={selectedSlot} />

//             {/* Practitioner details */}
//             {practitioner?.specialties?.length > 0 && (
//               <div style={{ background: 'white', borderRadius: 16, padding: 20,
//                             border: '1px solid var(--border)', marginTop: 16 }}>
//                 <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)',
//                             textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
//                   Specialties
//                 </p>
//                 <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
//                   {practitioner.specialties.map(s => (
//                     <span key={s} style={{ background: '#fdf3d7', color: '#9a7535',
//                                            border: '1px solid #f5e4a8', borderRadius: 99,
//                                            padding: '3px 10px', fontSize: '0.75rem', fontWeight: 500 }}>
//                       {s}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }




import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPractitioner, getSlots }      from '../services/practitionerService'
import { getServices, holdSlot }          from '../services/bookingService'
import TimeSlotPicker  from '../components/booking/TimeSlotPicker'
import ServiceSelector from '../components/booking/ServiceSelector'
import BookingSummary  from '../components/booking/BookingSummary'
import Spinner         from '../components/common/Spinner'
import { toInputDate } from '../utils/dateUtils'

const STEPS = ['Service','Date & Time','Confirm']

export default function BookingPage({ onToast }) {
  const { practitionerId } = useParams()
  const navigate           = useNavigate()

  const [step,         setStep]         = useState(0)
  const [practitioner, setPractitioner] = useState(null)
  const [services,     setServices]     = useState([])
  const [slots,        setSlots]        = useState([])
  const [selDate,      setSelDate]      = useState(toInputDate())
  const [selSlot,      setSelSlot]      = useState(null)
  const [selSvc,       setSelSvc]       = useState(null)
  const [notes,        setNotes]        = useState('')
  const [loading,      setLoading]      = useState(true)
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [holding,      setHolding]      = useState(false)
  const [error,        setError]        = useState('')

  useEffect(() => {
    Promise.all([getPractitioner(practitionerId), getServices()])
      .then(([pr, sr]) => {
        setPractitioner(pr.data)
        const all = sr.data.results || sr.data
        const filtered = pr.data.salon ? all.filter(s => !s.salon || s.salon === pr.data.salon) : all
        setServices(filtered.length ? filtered : all)
      })
      .catch(() => onToast?.('Could not load practitioner', 'error'))
      .finally(() => setLoading(false))
  }, [practitionerId])

  useEffect(() => {
    if (!selDate) return
    setSlotsLoading(true)
    getSlots(practitionerId, selDate)
      .then(r => setSlots(r.data.slots || []))
      .catch(() => setSlots([]))
      .finally(() => setSlotsLoading(false))
  }, [practitionerId, selDate])

  const handleHold = async () => {
    if (!selSlot) return setError('Please select a time slot.')
    setHolding(true); setError('')
    try {
      const r = await holdSlot({
        practitioner_id: parseInt(practitionerId),
        slot_start:      selSlot.start,
        slot_end:        selSlot.end,
        service_id:      selSvc?.id || null,
        notes,
      })
      onToast?.('Slot held! Complete payment to confirm.')
      navigate(`/confirmation/${r.data.booking.id}`)
    } catch (err) {
      const msg = err.response?.data?.error || 'Slot unavailable. Choose another time.'
      setError(msg)
      onToast?.(msg, 'error')
    } finally { setHolding(false) }
  }

  if (loading) return <Spinner label="Loading..." />

  return (
    <div style={{ background:'var(--soft-white)', minHeight:'100vh' }}>

      {/* Header */}
      <div style={{ background:'linear-gradient(160deg,#1a1a2e,#16213e)', padding:'32px 24px' }}>
        <div style={{ maxWidth:900, margin:'0 auto' }}>
          <button onClick={() => navigate(-1)} style={{ background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.15)', color:'white', borderRadius:8, padding:'7px 14px', cursor:'pointer', fontSize:'0.85rem', marginBottom:20, fontFamily:'"DM Sans",sans-serif' }}>← Back</button>

          {practitioner && (
            <div style={{ display:'flex', gap:16, alignItems:'center', marginBottom:24 }}>
              <div style={{ width:54, height:54, borderRadius:'50%', background:'linear-gradient(135deg,#fdf3d7,#e8c97a)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'"Playfair Display",serif', fontSize:'1.4rem', fontWeight:700, color:'#9a7535', flexShrink:0 }}>
                {practitioner.user?.first_name?.[0] || 'S'}
              </div>
              <div>
                <h1 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.4rem', fontWeight:700, color:'white', marginBottom:4 }}>
                  Book with {practitioner.user?.full_name || 'Stylist'}
                </h1>
                <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>
                  {practitioner.salon_name} · ★ {parseFloat(practitioner.rating||0).toFixed(1)} · {practitioner.experience_years} yrs exp
                </p>
              </div>
            </div>
          )}

          {/* Steps */}
          <div style={{ display:'flex', alignItems:'center', gap:0 }}>
            {STEPS.map((s,i) => (
              <div key={s} style={{ display:'flex', alignItems:'center', flex:1 }}>
                <div style={{ width:28, height:28, borderRadius:'50%', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight:700, background: i<=step ? '#c9a84c':'rgba(255,255,255,0.15)', color: i<=step ? 'white':'rgba(255,255,255,0.4)', transition:'all 0.3s' }}>{i+1}</div>
                <span style={{ marginLeft:8, fontSize:'0.8rem', fontWeight: i===step?600:400, color: i===step?'white':'rgba(255,255,255,0.4)' }}>{s}</span>
                {i < STEPS.length-1 && <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.15)', margin:'0 12px' }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth:900, margin:'0 auto', padding:'32px 24px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:24, alignItems:'start' }}>

          {/* Step panel */}
          <div style={{ background:'white', borderRadius:20, padding:28, border:'1px solid var(--border)', boxShadow:'var(--shadow-sm)' }}>

            {/* Step 0 — Service */}
            {step === 0 && (
              <div>
                <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.2rem', fontWeight:600, marginBottom:6 }}>Choose a Service</h2>
                <p style={{ color:'var(--text-muted)', fontSize:'0.875rem', marginBottom:20 }}>Select the service you'd like to book.</p>
                {services.length === 0 ? (
                  <div style={{ textAlign:'center', padding:'32px 0' }}>
                    <p style={{ color:'var(--text-muted)', marginBottom:20 }}>No specific services listed — you can book directly.</p>
                    <button onClick={() => setStep(1)} className="btn-primary">Continue to Date & Time →</button>
                  </div>
                ) : (
                  <>
                    <ServiceSelector services={services} selectedService={selSvc} onSelect={setSelSvc} />
                    <button onClick={() => setStep(1)} disabled={!selSvc} className="btn-primary" style={{ marginTop:24, width:'100%', padding:'13px' }}>
                      Continue →
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Step 1 — Date & Time */}
            {step === 1 && (
              <div>
                <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.2rem', fontWeight:600, marginBottom:6 }}>Pick a Date & Time</h2>
                <p style={{ color:'var(--text-muted)', fontSize:'0.875rem', marginBottom:24 }}>Choose from available 30-minute slots.</p>

                <div style={{ marginBottom:24 }}>
                  <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--charcoal)', letterSpacing:'0.07em', textTransform:'uppercase', display:'block', marginBottom:8 }}>Date</label>
                  <input type="date" className="input" style={{ maxWidth:200 }}
                    value={selDate} min={toInputDate()}
                    onChange={e => { setSelDate(e.target.value); setSelSlot(null) }} />
                </div>

                <div>
                  <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--charcoal)', letterSpacing:'0.07em', textTransform:'uppercase', display:'block', marginBottom:12 }}>Available Times</label>
                  {slotsLoading ? <Spinner size="sm" label="Loading slots..." /> : (
                    <TimeSlotPicker slots={slots} selectedSlot={selSlot} onSelect={setSelSlot} />
                  )}
                </div>

                <div style={{ display:'flex', gap:12, marginTop:24 }}>
                  <button onClick={() => setStep(0)} className="btn-secondary" style={{ flex:1 }}>← Back</button>
                  <button onClick={() => setStep(2)} disabled={!selSlot} className="btn-primary" style={{ flex:2, padding:'13px' }}>Review Booking →</button>
                </div>
              </div>
            )}

            {/* Step 2 — Confirm */}
            {step === 2 && (
              <div>
                <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.2rem', fontWeight:600, marginBottom:6 }}>Confirm Booking</h2>
                <p style={{ color:'var(--text-muted)', fontSize:'0.875rem', marginBottom:24 }}>Review your selection and confirm.</p>

                <BookingSummary practitioner={practitioner} service={selSvc} slot={selSlot} />

                <div style={{ marginTop:20 }}>
                  <label style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--charcoal)', letterSpacing:'0.07em', textTransform:'uppercase', display:'block', marginBottom:8 }}>Notes (optional)</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)}
                    placeholder="Any special requests..." className="input" rows={3}
                    style={{ resize:'vertical', fontFamily:'"DM Sans",sans-serif' }} />
                </div>

                {error && <div style={{ background:'#fde8e8', border:'1px solid #fca5a5', borderRadius:10, padding:'12px 16px', marginTop:16, color:'#b91c1c', fontSize:'0.875rem' }}>⚠ {error}</div>}

                <div style={{ background:'#fdf3d7', border:'1px solid #f5e4a8', borderRadius:10, padding:'12px 16px', marginTop:16, display:'flex', gap:8 }}>
                  <span>⏳</span>
                  <p style={{ fontSize:'0.8rem', color:'#9a7535' }}>Slot held for <strong>10 minutes</strong> while you pay. Confirm now to secure it.</p>
                </div>

                <div style={{ display:'flex', gap:12, marginTop:20 }}>
                  <button onClick={() => setStep(1)} className="btn-secondary" style={{ flex:1 }}>← Back</button>
                  <button onClick={handleHold} disabled={holding} className="btn-primary" style={{ flex:2, padding:'13px' }}>
                    {holding ? 'Holding slot...' : '🔒 Hold Slot & Pay'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ position:'sticky', top:90, display:'flex', flexDirection:'column', gap:16 }}>
            <BookingSummary practitioner={practitioner} service={selSvc} slot={selSlot} />
            {practitioner?.specialties?.length > 0 && (
              <div style={{ background:'white', borderRadius:16, padding:18, border:'1px solid var(--border)' }}>
                <p style={{ fontSize:'0.75rem', fontWeight:600, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>Specialties</p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                  {practitioner.specialties.map(s => (
                    <span key={s} style={{ background:'#fdf3d7', color:'#9a7535', border:'1px solid #f5e4a8', borderRadius:99, padding:'3px 10px', fontSize:'0.75rem', fontWeight:500 }}>{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}