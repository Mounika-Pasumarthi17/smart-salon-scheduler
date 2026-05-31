import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { getMyBookings } from '../services/bookingService'
import { createIntent, confirmPayment } from '../services/paymentService'
import { formatDateTime } from '../utils/dateUtils'
import Spinner from '../components/common/Spinner'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

/* ── Inner Stripe form ── */
function CheckoutForm({ bookingId, onSuccess, amount }) {
  const stripe   = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!stripe || !elements) return
    setLoading(true)
    setError('')

    const { error: stripeErr, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    })

    if (stripeErr) {
      setError(stripeErr.message || 'Payment failed. Please try again.')
      setLoading(false)
      return
    }

    // Tell our backend
    try {
      await confirmPayment(bookingId, paymentIntent.id)
      onSuccess()
    } catch (err) {
      setError(err.response?.data?.error || 'Payment captured but booking update failed. Contact support.')
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 20 }}>
        <PaymentElement options={{
          layout: 'tabs',
          fields: { billingDetails: { email: 'auto' } },
        }} />
      </div>

      {error && (
        <div style={{ background: '#fde8e8', border: '1px solid #fca5a5', borderRadius: 10, padding: '12px 16px', marginBottom: 16, color: '#b91c1c', fontSize: '0.875rem' }}>
          ⚠ {error}
        </div>
      )}

      <button type="submit" disabled={loading || !stripe}
        style={{ width: '100%', padding: '15px', borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '1rem', color: 'white', fontFamily: '"DM Sans",sans-serif', background: loading ? '#9ca3af' : 'linear-gradient(135deg,#c9a84c,#9a7535)', boxShadow: loading ? 'none' : '0 6px 20px rgba(201,168,76,0.4)', transition: 'all 0.2s' }}>
        {loading
          ? <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <span style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
              Processing payment...
            </span>
          : `🔒 Pay ${amount} — Confirm Appointment`}
      </button>

      <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: '0.75rem', marginTop: 12 }}>
        🔐 Secured by Stripe · Your card is never stored on our servers
      </p>
    </form>
  )
}

/* ── Main page ── */
export default function Confirmation({ onToast }) {
  const { id }   = useParams()
  const navigate = useNavigate()

  const [booking,      setBooking]      = useState(null)
  const [clientSecret, setClientSecret] = useState('')
  const [intentId,     setIntentId]     = useState('')
  const [amountDisplay,setAmountDisplay]= useState('')
  const [loading,      setLoading]      = useState(true)
  const [paid,         setPaid]         = useState(false)
  const [error,        setError]        = useState('')

  useEffect(() => {
    getMyBookings()
      .then(r => {
        const all = r.data.results || r.data
        const b   = all.find(b => b.id === parseInt(id))
        if (!b) { setError('Booking not found.'); setLoading(false); return }
        setBooking(b)
        if (b.status === 'confirmed') { setPaid(true); setLoading(false); return }
        // Create payment intent
        return createIntent(b.id)
      })
      .then(r => {
        if (!r) return
        setClientSecret(r.data.client_secret)
        setIntentId(r.data.payment_intent_id)
        setAmountDisplay(r.data.amount_display || '')
      })
      .catch(e => setError(e.response?.data?.error || 'Could not load payment details.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleSuccess = () => {
    setPaid(true)
    onToast?.('✅ Booking confirmed! Confirmation email sent.')
  }

  if (loading) return <Spinner label="Loading payment details..." />

  if (paid) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: '#faf9f6' }}>
      <div style={{ textAlign: 'center', maxWidth: 500, width: '100%' }}>
        {/* Success animation */}
        <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'linear-gradient(135deg,#d1fae5,#6ee7b7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.8rem', margin: '0 auto 28px', boxShadow: '0 12px 32px rgba(5,150,105,0.25)' }}>
          ✓
        </div>
        <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: '2rem', fontWeight: 700, marginBottom: 12, color: '#1a1a2e' }}>Booking Confirmed!</h1>
        <p style={{ color: '#6b7280', marginBottom: 8, fontSize: '0.95rem', lineHeight: 1.6 }}>
          Your appointment has been confirmed and a confirmation email has been sent to your registered email address.
        </p>

        {booking && (
          <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #f0ede8', margin: '24px 0', textAlign: 'left', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9ca3af', marginBottom: 16 }}>Your Booking</p>
            {[
              ['💇', 'Stylist',  booking.practitioner_name],
              ['✂️', 'Service',  booking.service_name || 'Appointment'],
              ['🏪', 'Salon',    booking.salon_name],
              ['📅', 'Time',     formatDateTime(booking.slot_start)],
              ['🔖', 'Ref',      `#SS${String(booking.id).padStart(6,'0')}`],
            ].map(([icon, label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f9f8f6' }}>
                <span style={{ color: '#9ca3af', fontSize: '0.875rem' }}>{icon} {label}</span>
                <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1a1a2e' }}>{val}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/my-bookings" style={{ textDecoration: 'none' }}>
            <button style={{ padding: '13px 28px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 700, color: 'white', background: 'linear-gradient(135deg,#c9a84c,#9a7535)', fontFamily: '"DM Sans",sans-serif', boxShadow: '0 4px 16px rgba(201,168,76,0.35)' }}>
              View My Bookings
            </button>
          </Link>
          <Link to="/salons" style={{ textDecoration: 'none' }}>
            <button style={{ padding: '13px 24px', borderRadius: 10, border: '1.5px solid #e8e4df', cursor: 'pointer', fontWeight: 600, color: '#6b7280', background: 'white', fontFamily: '"DM Sans",sans-serif' }}>
              Browse More Salons
            </button>
          </Link>
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '80vh', background: '#faf9f6', padding: '48px 24px' }}>
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.8rem', fontWeight: 700, marginBottom: 6, color: '#1a1a2e' }}>Complete Payment</h1>
        <p style={{ color: '#6b7280', marginBottom: 32, fontSize: '0.9rem' }}>
          Your slot is held for 10 minutes. Complete payment to confirm.
        </p>

        {error ? (
          <div style={{ background: '#fde8e8', border: '1px solid #fca5a5', borderRadius: 12, padding: '16px 20px', color: '#b91c1c' }}>
            <p style={{ fontWeight: 600, margin: '0 0 6px' }}>⚠ Error</p>
            <p style={{ margin: 0, fontSize: '0.875rem' }}>{error}</p>
            <Link to="/salons" style={{ color: '#c9a84c', textDecoration: 'none', fontSize: '0.85rem', marginTop: 10, display: 'inline-block' }}>← Back to salons</Link>
          </div>
        ) : (
          <>
            {/* Booking summary */}
            {booking && (
              <div style={{ background: 'linear-gradient(145deg,#1a1a2e,#16213e)', borderRadius: 18, padding: 22, marginBottom: 24, color: 'white' }}>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 14 }}>Booking Summary</p>
                {[
                  ['💇', booking.practitioner_name],
                  ['✂️', booking.service_name || 'Appointment'],
                  ['📅', formatDateTime(booking.slot_start)],
                ].map(([icon, val]) => (
                  <div key={val} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'center' }}>
                    <span style={{ background: 'rgba(255,255,255,0.08)', padding: '5px 7px', borderRadius: 7, fontSize: '0.85rem' }}>{icon}</span>
                    <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.85)' }}>{val}</span>
                  </div>
                ))}
                {amountDisplay && (
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 14, marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Total</span>
                    <span style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.5rem', fontWeight: 700, color: '#c9a84c' }}>{amountDisplay}</span>
                  </div>
                )}
              </div>
            )}

            {/* Hold timer */}
            <div style={{ background: '#fdf3d7', border: '1px solid #f5e4a8', borderRadius: 10, padding: '12px 16px', marginBottom: 20, display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontSize: '1.1rem' }}>⏳</span>
              <div>
                <p style={{ fontSize: '0.82rem', color: '#9a7535', fontWeight: 600, margin: 0 }}>Slot reserved for 10 minutes</p>
                <p style={{ fontSize: '0.76rem', color: '#c9a84c', margin: '2px 0 0' }}>Complete payment before the hold expires.</p>
              </div>
            </div>

            {/* Stripe payment form */}
            {clientSecret && (
              <div style={{ background: 'white', borderRadius: 18, padding: 28, border: '1px solid #f0ede8', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9ca3af', marginBottom: 20 }}>Payment Details</p>
                <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe', variables: { colorPrimary: '#c9a84c', colorBackground: '#ffffff', colorText: '#1a1a2e', borderRadius: '10px' } } }}>
                  <CheckoutForm bookingId={parseInt(id)} onSuccess={handleSuccess} amount={amountDisplay} />
                </Elements>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

