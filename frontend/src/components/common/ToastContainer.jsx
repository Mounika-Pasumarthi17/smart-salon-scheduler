export default function ToastContainer({ toasts }) {
  return (
    <div style={{ position:'fixed', top:80, right:24, zIndex:9999, display:'flex', flexDirection:'column', gap:8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          padding:'12px 20px', borderRadius:10, fontWeight:500, fontSize:'0.875rem',
          color:'white', boxShadow:'0 8px 24px rgba(0,0,0,0.2)',
          background: t.type === 'error' ? '#b91c1c' : t.type === 'warning' ? '#d97706' : '#1a8a54',
          animation:'fadeUp 0.3s ease', fontFamily:'"DM Sans",sans-serif',
        }}>
          {t.msg}
        </div>
      ))}
    </div>
  )
}