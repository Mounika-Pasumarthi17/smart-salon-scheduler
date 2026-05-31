// import { useState } from 'react'
// import { sentimentColor, sentimentEmoji } from '../../utils/sentimentUtils'

// export default function ReviewList({ reviews }) {
//   const [filter, setFilter] = useState('all')

//   if (!reviews?.length) return (
//     <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
//       <div style={{ fontSize: '2rem', marginBottom: 12 }}>💬</div>
//       <p>No reviews yet for this salon.</p>
//     </div>
//   )

//   const filtered = filter === 'all' ? reviews : reviews.filter(r => r.sentiment === filter)

//   return (
//     <div>
//       {/* Sentiment filter */}
//       <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
//         {['all', 'positive', 'neutral', 'negative'].map(f => (
//           <button key={f} onClick={() => setFilter(f)} style={{
//             padding: '6px 16px', borderRadius: 99, fontSize: '0.8rem', fontWeight: 500,
//             cursor: 'pointer', transition: 'all 0.15s', border: '1.5px solid',
//             background: filter === f ? '#c9a84c' : 'white',
//             borderColor: filter === f ? '#c9a84c' : 'var(--border)',
//             color: filter === f ? 'white' : 'var(--text-muted)',
//             textTransform: 'capitalize',
//           }}>
//             {f === 'all' ? '📋 All' : f === 'positive' ? '😊 Positive' : f === 'negative' ? '😞 Negative' : '😐 Neutral'}
//             {f !== 'all' && (
//               <span style={{ marginLeft: 4, opacity: 0.7 }}>
//                 ({reviews.filter(r => r.sentiment === f).length})
//               </span>
//             )}
//           </button>
//         ))}
//       </div>

//       {/* Review cards */}
//       <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
//         {filtered.map((review, i) => (
//           <div key={review.id || i} style={{
//             background: 'white', borderRadius: 14, padding: '18px 20px',
//             border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)',
//           }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between',
//                           alignItems: 'flex-start', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
//               <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
//                 <div style={{
//                   width: 36, height: 36, borderRadius: '50%',
//                   background: 'linear-gradient(135deg,#fdf3d7,#e8c97a)',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   fontSize: '0.85rem', fontWeight: 700, color: '#9a7535',
//                 }}>
//                   {review.author_name?.[0]?.toUpperCase() || 'G'}
//                 </div>
//                 <div>
//                   <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--charcoal)' }}>
//                     {review.author_name || 'Guest'}
//                   </p>
//                   <div style={{ display: 'flex', gap: 1, marginTop: 2 }}>
//                     {[1,2,3,4,5].map(i => (
//                       <span key={i} style={{ color: i <= review.rating ? '#c9a84c' : '#e0dbd3',
//                                              fontSize: '0.7rem' }}>★</span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//               <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
//                 {review.sentiment && (
//                   <span style={{
//                     background: review.sentiment === 'positive' ? '#e8f8f1'
//                                : review.sentiment === 'negative' ? '#fde8e8' : '#f3f4f6',
//                     color: review.sentiment === 'positive' ? '#1a8a54'
//                           : review.sentiment === 'negative' ? '#b91c1c' : '#6b7280',
//                     border: `1px solid ${review.sentiment === 'positive' ? '#b8ecd3'
//                                         : review.sentiment === 'negative' ? '#fca5a5' : '#e5e7eb'}`,
//                     borderRadius: 99, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 500,
//                   }}>
//                     {sentimentEmoji(review.sentiment)} {review.sentiment}
//                   </span>
//                 )}
//                 <span style={{ fontSize: '0.75rem', background: '#fdf3d7', color: '#9a7535',
//                                border: '1px solid #f5e4a8', borderRadius: 99, padding: '3px 10px',
//                                fontWeight: 600 }}>
//                   {review.source || 'Google'}
//                 </span>
//               </div>
//             </div>
//             {review.text && (
//               <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)',
//                           lineHeight: 1.65, fontStyle: 'italic' }}>
//                 "{review.text}"
//               </p>
//             )}
//           </div>
//         ))}
//         {!filtered.length && (
//           <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 32 }}>
//             No {filter} reviews found.
//           </p>
//         )}
//       </div>
//     </div>
//   )
// }



import { useState } from 'react'
import { sentimentBg, sentimentColor, sentimentEmoji, sentimentBorder } from '../../utils/sentimentUtils'

export default function ReviewList({ reviews }) {
  const [filter, setFilter] = useState('all')
  if (!reviews?.length) return (
    <div style={{ textAlign:'center', padding:'48px 0', color:'var(--text-muted)' }}>
      <div style={{ fontSize:'2rem', marginBottom:12 }}>💬</div>
      <p>No reviews yet. Be the first to review!</p>
    </div>
  )
  const shown = filter === 'all' ? reviews : reviews.filter(r => r.sentiment === filter)
  const counts = { positive: reviews.filter(r=>r.sentiment==='positive').length, neutral: reviews.filter(r=>r.sentiment==='neutral').length, negative: reviews.filter(r=>r.sentiment==='negative').length }
  const avg = (reviews.reduce((s,r) => s+r.rating,0)/reviews.length).toFixed(1)

  return (
    <div>
      {/* Summary */}
      <div style={{ background:'white', borderRadius:16, padding:24, border:'1px solid var(--border)', marginBottom:20 }}>
        <div style={{ display:'grid', gridTemplateColumns:'auto 1fr', gap:24, alignItems:'center' }}>
          <div style={{ textAlign:'center' }}>
            <div style={{ fontFamily:'"Playfair Display",serif', fontSize:'3.5rem', fontWeight:700, color:'#c9a84c', lineHeight:1 }}>{avg}</div>
            <div style={{ display:'flex', gap:2, justifyContent:'center', margin:'6px 0' }}>
              {[1,2,3,4,5].map(i => <span key={i} style={{ color: i<=Math.round(avg) ? '#c9a84c':'#e0dbd3' }}>★</span>)}
            </div>
            <div style={{ fontSize:'0.8rem', color:'var(--text-muted)' }}>{reviews.length} reviews</div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {[{l:'Positive',k:'positive',c:'#1a8a54'},{l:'Neutral',k:'neutral',c:'#6b7280'},{l:'Negative',k:'negative',c:'#b91c1c'}].map(s => (
              <div key={s.k} style={{ display:'flex', alignItems:'center', gap:10 }}>
                <span style={{ fontSize:'0.78rem', width:60, color:s.c, fontWeight:500 }}>{s.l}</span>
                <div style={{ flex:1, height:7, background:'#f0ede8', borderRadius:4, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${(counts[s.k]/reviews.length)*100}%`, background:s.c, borderRadius:4 }} />
                </div>
                <span style={{ fontSize:'0.78rem', color:'var(--text-muted)', width:20 }}>{counts[s.k]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter */}
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
        {['all','positive','neutral','negative'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding:'5px 14px', borderRadius:99, fontSize:'0.78rem', fontWeight:500, cursor:'pointer',
            border:'1.5px solid', transition:'all 0.15s', textTransform:'capitalize',
            background: filter===f ? '#c9a84c':'white',
            borderColor: filter===f ? '#c9a84c':'var(--border)',
            color: filter===f ? 'white':'var(--text-muted)',
            fontFamily:'"DM Sans",sans-serif',
          }}>
            {f==='all'?`All (${reviews.length})`:f==='positive'?`😊 ${counts.positive}`:f==='negative'?`😞 ${counts.negative}`:`😐 ${counts.neutral}`}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {shown.map((r,i) => (
          <div key={r.id||i} style={{ background:'white', borderRadius:14, padding:'16px 20px', border:'1px solid var(--border)', boxShadow:'var(--shadow-sm)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10, gap:8, flexWrap:'wrap' }}>
              <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                <div style={{ width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg,#fdf3d7,#e8c97a)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.85rem', fontWeight:700, color:'#9a7535' }}>
                  {r.author_name?.[0]?.toUpperCase() || 'G'}
                </div>
                <div>
                  <p style={{ fontWeight:600, fontSize:'0.875rem' }}>{r.author_name || 'Guest'}</p>
                  <div style={{ display:'flex', gap:1 }}>
                    {[1,2,3,4,5].map(i => <span key={i} style={{ color: i<=r.rating ? '#c9a84c':'#e0dbd3', fontSize:'0.7rem' }}>★</span>)}
                  </div>
                </div>
              </div>
              {r.sentiment && (
                <span style={{ background:sentimentBg(r.sentiment), color:sentimentColor(r.sentiment), border:`1px solid ${sentimentBorder(r.sentiment)}`, borderRadius:99, padding:'3px 10px', fontSize:'0.72rem', fontWeight:500 }}>
                  {sentimentEmoji(r.sentiment)} {r.sentiment}
                </span>
              )}
            </div>
            {r.text && <p style={{ fontSize:'0.875rem', color:'var(--text-muted)', lineHeight:1.65, fontStyle:'italic' }}>"{r.text}"</p>}
          </div>
        ))}
        {!shown.length && <p style={{ textAlign:'center', color:'var(--text-muted)', padding:32 }}>No {filter} reviews.</p>}
      </div>
    </div>
  )
}