// export default function Spinner({ size = 'md', label = '' }) {
//   const sizes = { sm: 20, md: 36, lg: 52 }
//   const s     = sizes[size]
//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',
//                   justifyContent: 'center', padding: size === 'sm' ? 8 : 40, gap: 12 }}>
//       <div style={{
//         width: s, height: s,
//         border: `${size === 'sm' ? 2 : 3}px solid #f0ede8`,
//         borderTopColor: '#c9a84c',
//         borderRadius: '50%',
//         animation: 'spin 0.75s linear infinite',
//       }} />
//       {label && <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{label}</p>}
//     </div>
//   )
// }


export default function Spinner({ size='md', label='' }) {
  const s = { sm:20, md:36, lg:52 }[size]
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding: size==='sm'?8:40, gap:12 }}>
      <div style={{ width:s, height:s, border:`${size==='sm'?2:3}px solid #f0ede8`, borderTopColor:'#c9a84c', borderRadius:'50%', animation:'spin 0.75s linear infinite' }} />
      {label && <p style={{ color:'var(--text-muted)', fontSize:'0.85rem' }}>{label}</p>}
    </div>
  )
}