// import { createContext, useState } from 'react'

// export const BookingContext = createContext(null)

// export function BookingProvider({ children }) {
//   const [bookingData, setBookingData] = useState({
//     salon: null,
//     practitioner: null,
//     service: null,
//     slot: null,
//     booking: null,
//   })

//   const updateBooking = (key, value) =>
//     setBookingData(prev => ({ ...prev, [key]: value }))

//   const clearBooking = () =>
//     setBookingData({ salon: null, practitioner: null, service: null, slot: null, booking: null })

//   return (
//     <BookingContext.Provider value={{ bookingData, updateBooking, clearBooking }}>
//       {children}
//     </BookingContext.Provider>
//   )
// }




import { createContext, useState, useContext } from 'react'

export const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [data, setData] = useState({ salon:null, practitioner:null, service:null, slot:null, booking:null })
  const set   = (k, v) => setData(p => ({ ...p, [k]: v }))
  const clear = ()     => setData({ salon:null, practitioner:null, service:null, slot:null, booking:null })
  return <BookingContext.Provider value={{ data, set, clear }}>{children}</BookingContext.Provider>
}

export const useBooking = () => useContext(BookingContext)