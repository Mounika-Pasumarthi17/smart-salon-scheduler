// export const groupSlotsByHour = (slots) => {
//   const groups = {}
//   slots.forEach(slot => {
//     const hour = new Date(slot.start).getHours()
//     const label = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening'
//     if (!groups[label]) groups[label] = []
//     groups[label].push(slot)
//   })
//   return groups
// }

// export const formatSlotTime = (isoStr) =>
//   new Date(isoStr).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

export const formatSlotTime = iso => new Date(iso).toLocaleTimeString('en-IN',{ hour:'2-digit', minute:'2-digit' })

export const groupSlotsByPeriod = slots => {
  const g = { Morning:[], Afternoon:[], Evening:[] }
  slots.forEach(s => {
    const h = new Date(s.start).getHours()
    if (h < 12) g.Morning.push(s)
    else if (h < 17) g.Afternoon.push(s)
    else g.Evening.push(s)
  })
  return g
}