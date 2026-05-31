// import { formatDateTime } from '../../utils/dateUtils'

// export default function BookingSummary({ practitioner, service, slot }) {
//   const hasContent = practitioner || service || slot

//   return (
//     <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#16213e)',
//                   borderRadius: 16, padding: 20, color: 'white' }}>
//       <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em',
//                   textTransform: 'uppercase', color: '#c9a84c', marginBottom: 16 }}>
//         Booking Summary
//       </p>

//       {!hasContent ? (
//         <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>
//           Your selections will appear here.
//         </p>
//       ) : (
//         <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//           {practitioner && (
//             <Row icon="💇" label="Stylist" val={practitioner.user?.full_name} />
//           )}
//           {service && (
//             <>
//               <Row icon="✂️" label="Service" val={service.name} />
//               <Row icon="⏱"  label="Duration" val={`${service.duration_minutes} min`} />
//             </>
//           )}
//           {slot && (
//             <Row icon="📅" label="Time" val={formatDateTime(slot.start)} />
//           )}
//           {service && (
//             <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 12, marginTop: 4 }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Total</span>
//                 <span style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.4rem',
//                                fontWeight: 700, color: '#c9a84c' }}>
//                   ₹{service.price}
//                 </span>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   )
// }

// function Row({ icon, label, val }) {
//   return (
//     <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
//       <span style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 7,
//                      padding: '5px 7px', fontSize: '0.85rem', flexShrink: 0 }}>{icon}</span>
//       <div>
//         <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)',
//                     textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 1 }}>{label}</p>
//         <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'white' }}>{val}</p>
//       </div>
//     </div>
//   )
// }








import { formatDateTime } from '../../utils/dateUtils'

export default function BookingSummary({ practitioner, service, slot }) {
  return (
    <div style={{ background:'linear-gradient(135deg,#1a1a2e,#16213e)', borderRadius:16, padding:20, color:'white' }}>
      <p style={{ fontSize:'0.68rem', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'#c9a84c', marginBottom:16 }}>Booking Summary</p>
      {!practitioner && !service && !slot ? (
        <p style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.85rem' }}>Your selections appear here.</p>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {practitioner && <Row icon="💇" label="Stylist"   val={practitioner.user?.full_name || 'Stylist'} />}
          {service      && <Row icon="✂️" label="Service"   val={service.name} />}
          {service      && <Row icon="⏱"  label="Duration"  val={`${service.duration_minutes} min`} />}
          {slot         && <Row icon="📅" label="Time"      val={formatDateTime(slot.start)} />}
          {service && (
            <div style={{ borderTop:'1px solid rgba(255,255,255,0.1)', paddingTop:12, marginTop:4 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:'0.85rem', color:'rgba(255,255,255,0.5)' }}>Total</span>
                <span style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.5rem', fontWeight:700, color:'#c9a84c' }}>₹{service.price}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Row({ icon, label, val }) {
  return (
    <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
      <span style={{ background:'rgba(255,255,255,0.08)', borderRadius:7, padding:'5px 7px', fontSize:'0.85rem', flexShrink:0 }}>{icon}</span>
      <div>
        <p style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.4)', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:1 }}>{label}</p>
        <p style={{ fontSize:'0.875rem', fontWeight:500, color:'white' }}>{val}</p>
      </div>
    </div>
  )
}