// export const formatDate = (dateStr) =>
//   new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

// export const formatTime = (dateStr) =>
//   new Date(dateStr).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

// export const formatDateTime = (dateStr) => `${formatDate(dateStr)} at ${formatTime(dateStr)}`

// export const toDateInputValue = (date = new Date()) =>
//   date.toISOString().split('T')[0]

// export const isToday = (dateStr) =>
//   new Date(dateStr).toDateString() === new Date().toDateString()

// export const addDays = (date, days) => {
//   const d = new Date(date)
//   d.setDate(d.getDate() + days)
//   return d
// }


export const formatDate     = d => new Date(d).toLocaleDateString('en-IN',{ weekday:'short', month:'short', day:'numeric', year:'numeric' })
export const formatTime     = d => new Date(d).toLocaleTimeString('en-IN',{ hour:'2-digit', minute:'2-digit' })
export const formatDateTime = d => `${formatDate(d)} at ${formatTime(d)}`
export const toInputDate    = (d = new Date()) => d.toISOString().split('T')[0]
export const addDays        = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x }