// import { groupSlotsByHour, formatSlotTime } from '../../utils/slotUtils'

// export default function TimeSlotPicker({ slots, selectedSlot, onSelect }) {
//   const groups   = groupSlotsByHour(slots)
//   const available = slots.filter(s => s.is_available).length

//   if (!slots.length) return (
//     <div style={{ textAlign: 'center', padding: '40px 0' }}>
//       <div style={{ fontSize: '2rem', marginBottom: 10 }}>📅</div>
//       <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
//         No slots available for this date. Try another day.
//       </p>
//     </div>
//   )

//   return (
//     <div>
//       <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 16 }}>
//         {available} slot{available !== 1 ? 's' : ''} available · Click to select
//       </p>
//       <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
//         {Object.entries(groups).map(([label, groupSlots]) => (
//           <div key={label}>
//             <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)',
//                         textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
//               {label === 'Morning' ? '🌅' : label === 'Afternoon' ? '☀️' : '🌙'} {label}
//             </p>
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: 8 }}>
//               {groupSlots.map((slot, i) => {
//                 const isSelected = selectedSlot?.start === slot.start
//                 return (
//                   <button key={i} disabled={!slot.is_available} onClick={() => onSelect(slot)}
//                     style={{
//                       padding: '10px 6px', borderRadius: 10, fontSize: '0.82rem', fontWeight: 500,
//                       border: '1.5px solid', cursor: slot.is_available ? 'pointer' : 'not-allowed',
//                       transition: 'all 0.15s', textAlign: 'center',
//                       background: !slot.is_available ? '#f8f7f4'
//                                 : isSelected      ? '#c9a84c' : 'white',
//                       borderColor: !slot.is_available ? '#f0ede8'
//                                  : isSelected      ? '#c9a84c' : 'var(--border)',
//                       color: !slot.is_available ? '#ccc'
//                            : isSelected      ? 'white' : 'var(--charcoal)',
//                       boxShadow: isSelected ? '0 4px 14px rgba(201,168,76,0.35)' : 'none',
//                       transform: isSelected ? 'scale(1.04)' : 'scale(1)',
//                       textDecoration: !slot.is_available ? 'line-through' : 'none',
//                     }}>
//                     {formatSlotTime(slot.start)}
//                   </button>
//                 )
//               })}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }



import { groupSlotsByPeriod, formatSlotTime } from '../../utils/slotUtils'

const ICONS = { Morning:'🌅', Afternoon:'☀️', Evening:'🌙' }

export default function TimeSlotPicker({ slots, selectedSlot, onSelect }) {
  const groups    = groupSlotsByPeriod(slots)
  const available = slots.filter(s => s.is_available).length

  if (!slots.length) return (
    <div style={{ textAlign:'center', padding:'40px 0' }}>
      <div style={{ fontSize:'2rem', marginBottom:10 }}>📅</div>
      <p style={{ color:'var(--text-muted)', fontSize:'0.875rem' }}>No slots for this date. Try another day.</p>
    </div>
  )

  return (
    <div>
      <p style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:16 }}>
        {available} slot{available!==1?'s':''} available · {slots.length - available} booked
      </p>
      <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
        {Object.entries(groups).filter(([,s]) => s.length>0).map(([period, pSlots]) => (
          <div key={period}>
            <p style={{ fontSize:'0.75rem', fontWeight:600, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>
              {ICONS[period]} {period}
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(88px,1fr))', gap:8 }}>
              {pSlots.map((slot,i) => {
                const sel = selectedSlot?.start === slot.start
                return (
                  <button key={i} disabled={!slot.is_available} onClick={() => onSelect(slot)}
                    style={{
                      padding:'10px 6px', borderRadius:10, fontSize:'0.82rem', fontWeight:500,
                      border:'1.5px solid', cursor: slot.is_available?'pointer':'not-allowed',
                      transition:'all 0.15s', textAlign:'center', fontFamily:'"DM Sans",sans-serif',
                      background: !slot.is_available ? '#f8f7f4' : sel ? '#c9a84c' : 'white',
                      borderColor: !slot.is_available ? '#f0ede8' : sel ? '#c9a84c' : 'var(--border)',
                      color: !slot.is_available ? '#ccc' : sel ? 'white' : 'var(--charcoal)',
                      boxShadow: sel ? '0 4px 14px rgba(201,168,76,0.35)':'none',
                      transform: sel ? 'scale(1.04)':'scale(1)',
                      textDecoration: !slot.is_available ? 'line-through':'none',
                    }}>
                    {formatSlotTime(slot.start)}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}