// export default function ServiceSelector({ services, selectedService, onSelect }) {
//   return (
//     <div className="grid gap-3">
//       {services.map(service => (
//         <button
//           key={service.id}
//           onClick={() => onSelect(service)}
//           className={`p-4 rounded-lg border text-left transition-colors
//             ${selectedService?.id === service.id
//               ? 'border-purple-500 bg-purple-50'
//               : 'border-gray-200 hover:border-purple-300'}`}
//         >
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="font-medium text-gray-900">{service.name}</p>
//               <p className="text-sm text-gray-500">{service.duration_minutes} min</p>
//             </div>
//             <span className="text-purple-600 font-semibold">${service.price}</span>
//           </div>
//         </button>
//       ))}
//     </div>
//   )
// }





export default function ServiceSelector({ services, selectedService, onSelect }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
      {services.map(s => (
        <button key={s.id} onClick={() => onSelect(s)}
          style={{ padding:'14px 18px', borderRadius:12, border:`1.5px solid ${selectedService?.id===s.id ? '#c9a84c':'var(--border)'}`, background: selectedService?.id===s.id ? '#fdf3d7':'white', cursor:'pointer', textAlign:'left', transition:'all 0.15s', fontFamily:'"DM Sans",sans-serif' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <p style={{ fontWeight:600, fontSize:'0.9rem', color:'var(--charcoal)', marginBottom:2 }}>{s.name}</p>
              <p style={{ fontSize:'0.8rem', color:'var(--text-muted)' }}>{s.duration_minutes} min{s.description ? ` · ${s.description}` : ''}</p>
            </div>
            <span style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.1rem', fontWeight:700, color:'#c9a84c' }}>₹{s.price}</span>
          </div>
        </button>
      ))}
    </div>
  )
}