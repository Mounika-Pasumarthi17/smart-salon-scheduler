import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
// import { getMyBookings, cancelBook } from '../services/bookingService'
import { requestRefund } from '../services/paymentService'
import api from '../services/api'
import { formatDateTime } from '../utils/dateUtils'
import Spinner from '../components/common/Spinner'
import { getMyBookings, getRefundPolicy, cancelBook, rescheduleBook } from '../services/bookingService'

const STATUS_STYLE = {
  confirmed:   { bg:'#ecfdf5', color:'#059669', border:'#a7f3d0', label:'Confirmed' },
  held:        { bg:'#fffbeb', color:'#d97706', border:'#fde68a', label:'Pending Payment' },
  cancelled:   { bg:'#fef2f2', color:'#dc2626', border:'#fca5a5', label:'Cancelled' },
  completed:   { bg:'#eff6ff', color:'#2563eb', border:'#bfdbfe', label:'Completed' },
  no_show:     { bg:'#f9fafb', color:'#6b7280', border:'#e5e7eb', label:'No Show' },
  rescheduled: { bg:'#faf5ff', color:'#7c3aed', border:'#ddd6fe', label:'Rescheduled' },
}

export default function MyBookings({ onToast }) {
  const [bookings,       setBookings]       = useState([])
  const [loading,        setLoading]        = useState(true)
  const [cancelling,     setCancelling]     = useState(null)
  const [refundPreview,  setRefundPreview]  = useState(null)
  const [rescheduling,   setRescheduling]   = useState(null)
  const [rescheduleData, setRescheduleData] = useState({ date: '', time: '' })

  const load = () => {
    setLoading(true)
    getMyBookings()
      .then(r => setBookings(r.data.results || r.data))
      .finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  // const previewRefund = async (bookingId) => {
  //   try {
  //     const r = await api.get(`/bookings/${bookingId}/refund-policy/`)
  //     setRefundPreview({ bookingId, ...r.data })
  //   } catch (e) {
  //     onToast?.('Could not load refund policy', 'error')
  //   }
  // }
  const previewRefund = async (bookingId) => {
  try {
    const r = await getRefundPolicy(bookingId)
    setRefundPreview({ bookingId, ...r.data })
  } catch (e) {
    const msg = e.response?.data?.error || 'Could not load refund policy'
    onToast?.(msg, 'error')
  }
}

  // const handleCancel = async () => {
  //   if (!refundPreview) return
  //   setCancelling(refundPreview.bookingId)
  //   try {
  //     // Cancel booking + process Stripe refund
  //     const r = await api.post(`/bookings/${refundPreview.bookingId}/cancel/`)
  //     const { refund_amount, refund_percent, reason } = r.data
  //     onToast?.(refund_percent > 0
  //       ? `✓ Cancelled. ₹${refund_amount.toFixed(2)} refund (${refund_percent}%) processing. Email sent.`
  //       : '✓ Cancelled. No refund per policy. Email sent.')
  //     setRefundPreview(null)
  //     load()
  //   } catch (e) {
  //     onToast?.(e.response?.data?.error || 'Could not cancel', 'error')
  //   } finally { setCancelling(null) }
  // }

  // Confirm cancel
const handleCancel = async () => {
  if (!refundPreview) return
  setCancelling(refundPreview.bookingId)
  try {
    const r = await cancelBook(refundPreview.bookingId)
    const { refund_amount, refund_percent, message } = r.data
    onToast?.(message || `Booking cancelled. Refund email sent.`)
    setRefundPreview(null)
    load()
  } catch (e) {
    const msg = e.response?.data?.error || 'Could not cancel booking'
    onToast?.(msg, 'error')
  } finally {
    setCancelling(null)
  }
}

  // const handleReschedule = async () => {
  //   if (!rescheduling || !rescheduleData.date || !rescheduleData.time) {
  //     onToast?.('Please select a new date and time', 'warning'); return
  //   }
  //   try {
  //     const slot_start = new Date(`${rescheduleData.date}T${rescheduleData.time}:00`)
  //     const slot_end   = new Date(slot_start.getTime() + 30 * 60000)
  //     await api.post(`/bookings/${rescheduling}/reschedule/`, {
  //       new_slot_start: slot_start.toISOString(),
  //       new_slot_end:   slot_end.toISOString(),
  //     })
  //     onToast?.('✓ Appointment rescheduled! Confirmation email sent.')
  //     setRescheduling(null)
  //     setRescheduleData({ date: '', time: '' })
  //     load()
  //   } catch (e) {
  //     onToast?.(e.response?.data?.error || 'Could not reschedule', 'error')
  //   }
  // }

  // Confirm reschedule
const handleReschedule = async () => {
  if (!rescheduling || !rescheduleData.date || !rescheduleData.time) {
    onToast?.('Please select a new date and time', 'warning')
    return
  }
  try {
    const slot_start = new Date(`${rescheduleData.date}T${rescheduleData.time}:00`)
    const slot_end   = new Date(slot_start.getTime() + 30 * 60000)

    const r = await rescheduleBook(rescheduling, {
      new_slot_start: slot_start.toISOString(),
      new_slot_end:   slot_end.toISOString(),
    })

    onToast?.(r.data.message || '✓ Rescheduled! Confirmation email sent.')
    setRescheduling(null)
    setRescheduleData({ date: '', time: '' })
    load()
  } catch (e) {
    const msg = e.response?.data?.error || 'Could not reschedule'
    onToast?.(msg, 'error')
  }
}

  const upcoming = bookings.filter(b => ['confirmed','held'].includes(b.status))
  const past     = bookings.filter(b => ['completed','cancelled','no_show','rescheduled'].includes(b.status))

  if (loading) return <Spinner label="Loading bookings..." />

  return (
    <div style={S.page}>
      {/* ── HEADER ── */}
      <div style={S.header}>
        <div style={S.headerInner}>
          <h1 style={S.h1}>My Bookings</h1>
          <p style={S.sub}>Manage your appointments, cancel with refund, or reschedule.</p>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginTop:20 }}>
            {[
              { label:`${upcoming.length} Upcoming`, bg:'rgba(201,168,76,0.15)', color:'#c9a84c', border:'rgba(201,168,76,0.3)' },
              { label:`${past.length} Past`,         bg:'rgba(255,255,255,0.07)', color:'rgba(255,255,255,0.5)', border:'rgba(255,255,255,0.12)' },
            ].map(t => (
              <div key={t.label} style={{ background:t.bg, border:`1px solid ${t.border}`, borderRadius:99, padding:'6px 16px', fontSize:'0.82rem', fontWeight:600, color:t.color }}>
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── REFUND PREVIEW MODAL ── */}
      {refundPreview && (
        <div style={S.overlay}>
          <div style={S.modal}>
            <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.3rem', fontWeight:700, marginBottom:6 }}>Cancel Appointment</h3>
            <p style={{ color:'#6b7280', fontSize:'0.875rem', marginBottom:24 }}>Review the refund before confirming.</p>

            {/* Refund tiers info */}
            <div style={{ background:'#f9fafb', borderRadius:14, padding:20, marginBottom:20 }}>
              <p style={{ fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'#9ca3af', marginBottom:14 }}>Cancellation Policy</p>
              {[
                {h:'24+ hours',  pct:100, col:'#059669', bg:'#ecfdf5'},
                {h:'4–24 hours', pct:50,  col:'#d97706', bg:'#fffbeb'},
                {h:'1–4 hours',  pct:25,  col:'#dc2626', bg:'#fef2f2'},
                {h:'< 1 hour',   pct:0,   col:'#6b7280', bg:'#f9fafb'},
              ].map(t => (
                <div key={t.h} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 12px', background:t.bg, borderRadius:8, marginBottom:6, border:`1px solid ${t.col}22` }}>
                  <span style={{ fontSize:'0.82rem', color:'#374151' }}>Before appointment: <strong>{t.h}</strong></span>
                  <span style={{ fontWeight:700, color:t.col, fontSize:'0.85rem' }}>{t.pct}% refund</span>
                </div>
              ))}
            </div>

            {/* Your refund */}
            <div style={{ background:'linear-gradient(135deg,#eff6ff,#dbeafe)', borderRadius:14, padding:20, marginBottom:20, border:'1px solid #bfdbfe' }}>
              <p style={{ fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'#3b82f6', marginBottom:10 }}>Your Refund</p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div>
                  <p style={{ fontWeight:700, color:'#1d4ed8', fontSize:'1.5rem', margin:0 }}>₹{refundPreview.refund_amount?.toFixed(2) || '0.00'}</p>
                  <p style={{ color:'#3b82f6', fontSize:'0.8rem', margin:'4px 0 0' }}>{refundPreview.label}</p>
                </div>
                <div style={{ textAlign:'right' }}>
                  <p style={{ color:'#6b7280', fontSize:'0.8rem' }}>Hours before: <strong>{refundPreview.hours_before?.toFixed(1)}h</strong></p>
                  <p style={{ color:'#6b7280', fontSize:'0.8rem' }}>Refund: <strong>{refundPreview.percent}%</strong></p>
                </div>
              </div>
            </div>

            <p style={{ color:'#6b7280', fontSize:'0.82rem', marginBottom:20 }}>
              {refundPreview.refund_amount > 0
                ? `₹${refundPreview.refund_amount.toFixed(2)} will be refunded to your original payment method within 5–10 business days.`
                : 'No refund will be issued per our cancellation policy.'}
              {' '}A confirmation email will be sent.
            </p>

            <div style={{ display:'flex', gap:10 }}>
              <button onClick={handleCancel} disabled={!!cancelling} style={{ flex:1, padding:'12px', borderRadius:10, border:'none', cursor:'pointer', fontWeight:700, color:'white', background:cancelling?'#9ca3af':'linear-gradient(135deg,#dc2626,#b91c1c)', fontFamily:'"DM Sans",sans-serif' }}>
                {cancelling ? 'Cancelling...' : `Confirm Cancel${refundPreview.refund_amount > 0 ? ` & Get ₹${refundPreview.refund_amount.toFixed(2)} Back` : ''}`}
              </button>
              <button onClick={() => setRefundPreview(null)} style={{ padding:'12px 20px', borderRadius:10, border:'1.5px solid #e8e4df', cursor:'pointer', fontWeight:600, color:'#6b7280', background:'white', fontFamily:'"DM Sans",sans-serif' }}>
                Keep Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── RESCHEDULE MODAL ── */}
      {rescheduling && (
        <div style={S.overlay}>
          <div style={S.modal}>
            <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.3rem', fontWeight:700, marginBottom:6 }}>Reschedule Appointment</h3>
            <p style={{ color:'#6b7280', fontSize:'0.875rem', marginBottom:24 }}>Choose a new date and time. Your old slot will be cancelled automatically.</p>
            <div style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:20 }}>
              <div>
                <label style={{ fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'#374151', display:'block', marginBottom:6 }}>New Date</label>
                <input type="date" value={rescheduleData.date} min={new Date().toISOString().split('T')[0]}
                  onChange={e => setRescheduleData(p => ({...p, date: e.target.value}))}
                  style={{ width:'100%', padding:'11px 14px', borderRadius:10, border:'1.5px solid #e8e4df', fontSize:'0.9rem', fontFamily:'"DM Sans",sans-serif', outline:'none', boxSizing:'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'#374151', display:'block', marginBottom:6 }}>New Time</label>
                <select value={rescheduleData.time} onChange={e => setRescheduleData(p => ({...p, time: e.target.value}))}
                  style={{ width:'100%', padding:'11px 14px', borderRadius:10, border:'1.5px solid #e8e4df', fontSize:'0.9rem', fontFamily:'"DM Sans",sans-serif', outline:'none', boxSizing:'border-box' }}>
                  <option value="">Select time...</option>
                  {Array.from({length:20}, (_,i) => {
                    const h = Math.floor(i/2) + 9
                    const m = i%2===0 ? '00' : '30'
                    const label = `${h>12?h-12:h}:${m} ${h>=12?'PM':'AM'}`
                    return <option key={i} value={`${String(h).padStart(2,'0')}:${m}`}>{label}</option>
                  })}
                </select>
              </div>
            </div>
            <div style={{ background:'#fffbeb', borderRadius:10, padding:'12px 16px', marginBottom:20, border:'1px solid #fde68a' }}>
              <p style={{ color:'#d97706', fontSize:'0.82rem', margin:0, fontWeight:600 }}>
                ℹ️ Rescheduling is free. Your old slot is cancelled and a new confirmation email is sent.
              </p>
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={handleReschedule} style={{ flex:1, padding:'12px', borderRadius:10, border:'none', cursor:'pointer', fontWeight:700, color:'white', background:'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily:'"DM Sans",sans-serif' }}>
                Confirm Reschedule
              </button>
              <button onClick={() => setRescheduling(null)} style={{ padding:'12px 20px', borderRadius:10, border:'1.5px solid #e8e4df', cursor:'pointer', fontWeight:600, color:'#6b7280', background:'white', fontFamily:'"DM Sans",sans-serif' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── CONTENT ── */}
      <div style={S.content}>
        {bookings.length === 0 ? (
          <div style={{ textAlign:'center', padding:'80px 0' }}>
            <div style={{ fontSize:'3.5rem', marginBottom:16 }}>📅</div>
            <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.5rem', marginBottom:10 }}>No bookings yet</h3>
            <p style={{ color:'#6b7280', marginBottom:24 }}>Find a salon and book your first appointment.</p>
            <Link to="/salons" style={{ textDecoration:'none' }}>
              <button style={{ padding:'13px 28px', borderRadius:10, border:'none', cursor:'pointer', fontWeight:700, color:'white', background:'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily:'"DM Sans",sans-serif' }}>Browse Salons</button>
            </Link>
          </div>
        ) : (
          <>
            {upcoming.length > 0 && (
              <section style={{ marginBottom:36 }}>
                <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.2rem', fontWeight:700, marginBottom:16, color:'#1a1a2e' }}>
                  Upcoming ({upcoming.length})
                </h2>
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                  {upcoming.map(b => (
                    <BookingCard key={b.id} booking={b}
                      onCancel={() => previewRefund(b.id)}
                      onReschedule={() => setRescheduling(b.id)} />
                  ))}
                </div>
              </section>
            )}
            {past.length > 0 && (
              <section>
                <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.2rem', fontWeight:700, marginBottom:16, color:'#1a1a2e' }}>
                  Past ({past.length})
                </h2>
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                  {past.map(b => <BookingCard key={b.id} booking={b} />)}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function BookingCard({ booking: b, onCancel, onReschedule }) {
  const ss = STATUS_STYLE[b.status] || STATUS_STYLE.cancelled
  const rt = b.refund_tier

  return (
    <div style={{ background:'white', borderRadius:18, border:'1px solid #f0ede8', boxShadow:'0 2px 16px rgba(0,0,0,0.06)', overflow:'hidden' }}>
      <div style={{ height:4, background: b.status==='confirmed'?'linear-gradient(to right,#059669,#047857)' : b.status==='held'?'linear-gradient(to right,#d97706,#b45309)' : '#e8e4df' }} />
      <div style={{ padding:'20px 24px' }}>
        <div style={{ display:'flex', gap:16, alignItems:'flex-start', flexWrap:'wrap' }}>
          <div style={{ width:48, height:48, borderRadius:'50%', background:'linear-gradient(135deg,#fdf3d7,#e8c97a)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', flexShrink:0 }}>✂️</div>
          <div style={{ flex:1, minWidth:200 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6, flexWrap:'wrap' }}>
              <span style={{ background:ss.bg, color:ss.color, border:`1px solid ${ss.border}`, borderRadius:99, padding:'3px 12px', fontSize:'0.73rem', fontWeight:700 }}>
                {ss.label}
              </span>
              <span style={{ color:'#9ca3af', fontSize:'0.73rem' }}>#{String(b.id).padStart(6,'0')}</span>
              {b.status === 'confirmed' && rt && (
                <span style={{ background:rt.color+'11', color:rt.color, border:`1px solid ${rt.color}33`, borderRadius:99, padding:'3px 10px', fontSize:'0.72rem', fontWeight:600 }}>
                  {rt.label} if cancelled now
                </span>
              )}
            </div>
            <p style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:2, color:'#1a1a2e' }}>{b.service_name || 'Appointment'}</p>
            <p style={{ color:'#6b7280', fontSize:'0.85rem', marginBottom:4 }}>💇 {b.practitioner_name} &nbsp;·&nbsp; 🏪 {b.salon_name}</p>
            <p style={{ color:'#c9a84c', fontSize:'0.85rem', fontWeight:600 }}>📅 {formatDateTime(b.slot_start)}</p>
            {b.service_price && <p style={{ color:'#6b7280', fontSize:'0.82rem', marginTop:3 }}>💰 ₹{b.service_price}</p>}
            {b.no_show_fee_charged && (
              <p style={{ color:'#dc2626', fontSize:'0.82rem', marginTop:3 }}>⚠ No-show fee: ₹{b.no_show_fee_amount}</p>
            )}
          </div>
          {['confirmed','held'].includes(b.status) && (
            <div style={{ display:'flex', flexDirection:'column', gap:8, flexShrink:0 }}>
              {b.status === 'held' && (
                <Link to={`/confirmation/${b.id}`} style={{ textDecoration:'none' }}>
                  <button style={{ padding:'9px 18px', borderRadius:9, border:'none', cursor:'pointer', fontWeight:700, fontSize:'0.82rem', color:'white', background:'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily:'"DM Sans",sans-serif', whiteSpace:'nowrap' }}>
                    Complete Payment
                  </button>
                </Link>
              )}
              {b.status === 'confirmed' && onReschedule && (
                <button onClick={onReschedule} style={{ padding:'9px 18px', borderRadius:9, border:'1.5px solid #e8e4df', cursor:'pointer', fontWeight:600, fontSize:'0.82rem', color:'#374151', background:'white', fontFamily:'"DM Sans",sans-serif' }}>
                  🔄 Reschedule
                </button>
              )}
              {onCancel && (
                <button onClick={onCancel} style={{ padding:'9px 18px', borderRadius:9, border:'1.5px solid #fca5a5', cursor:'pointer', fontWeight:600, fontSize:'0.82rem', color:'#dc2626', background:'#fef2f2', fontFamily:'"DM Sans",sans-serif' }}>
                  Cancel
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const S = {
  page:       { background:'#faf9f6', minHeight:'100vh' },
  header:     { background:'linear-gradient(145deg,#0d0d1a,#1a1a2e,#16213e)', padding:'56px 32px 52px' },
  headerInner:{ maxWidth:800, margin:'0 auto' },
  h1:         { fontFamily:'"Playfair Display",serif', fontSize:'clamp(1.8rem,4vw,2.6rem)', fontWeight:700, color:'white', marginBottom:8 },
  sub:        { color:'rgba(255,255,255,0.45)', fontSize:'0.95rem' },
  content:    { maxWidth:800, margin:'0 auto', padding:'32px 24px' },
  overlay:    { position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:20 },
  modal:      { background:'white', borderRadius:22, padding:32, width:'100%', maxWidth:480, boxShadow:'0 24px 64px rgba(0,0,0,0.25)', maxHeight:'90vh', overflowY:'auto' },
}