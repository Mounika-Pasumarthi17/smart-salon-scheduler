// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// import { AuthProvider } from './context/AuthContext'
// import { BookingProvider } from './context/BookingContext'
// import Navbar from './components/common/Navbar'
// import Home from './pages/Home'
// import SalonList from './pages/SalonList'
// import SalonDetail from './pages/SalonDetail'
// import BookingPage from './pages/BookingPage'
// import Confirmation from './pages/Confirmation'
// import MyBookings from './pages/MyBookings'
// import Login from './pages/Login'
// import Register from './pages/Register'
// import AdminDashboard from './pages/admin/Dashboard'
// import ManagePractitioners from './pages/admin/ManagePractitioners'
// import ManageSchedules from './pages/admin/ManageSchedules'
// import ViewBookings from './pages/admin/ViewBookings'
// import { useAuth } from './hooks/useAuth'

// function ProtectedRoute({ children, roles }) {
//   const { user, loading } = useAuth()
//   if (loading) return <div className="flex justify-center mt-20"><div className="spinner" /></div>
//   if (!user) return <Navigate to="/login" replace />
//   if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
//   return children
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <BookingProvider>
//           <Navbar />
//           <Routes>
//             <Route path="/"                    element={<Home />} />
//             <Route path="/salons"              element={<SalonList />} />
//             <Route path="/salons/:id"          element={<SalonDetail />} />
//             <Route path="/login"               element={<Login />} />
//             <Route path="/register"            element={<Register />} />
//             <Route path="/book/:practitionerId" element={
//               <ProtectedRoute><BookingPage /></ProtectedRoute>
//             } />
//             <Route path="/confirmation/:id"    element={
//               <ProtectedRoute><Confirmation /></ProtectedRoute>
//             } />
//             <Route path="/my-bookings"         element={
//               <ProtectedRoute><MyBookings /></ProtectedRoute>
//             } />
//             <Route path="/admin"               element={
//               <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
//             } />
//             <Route path="/admin/practitioners" element={
//               <ProtectedRoute roles={['admin']}><ManagePractitioners /></ProtectedRoute>
//             } />
//             <Route path="/admin/schedules"     element={
//               <ProtectedRoute roles={['admin']}><ManageSchedules /></ProtectedRoute>
//             } />
//             <Route path="/admin/bookings"      element={
//               <ProtectedRoute roles={['admin']}><ViewBookings /></ProtectedRoute>
//             } />
//           </Routes>
//         </BookingProvider>
//       </AuthProvider>
//     </BrowserRouter>
//   )
// }




import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider }    from './context/AuthContext'
import { BookingProvider } from './context/BookingContext'
import { useAuth }         from './hooks/useAuth'
import Navbar       from './components/common/Navbar'
import ToastContainer from './components/common/ToastContainer'
import Home         from './pages/Home'
import SalonList    from './pages/SalonList'
import SalonDetail  from './pages/SalonDetail'
import BookingPage  from './pages/BookingPage'
import Confirmation from './pages/Confirmation'
import MyBookings   from './pages/MyBookings'
import Login        from './pages/Login'
import Register     from './pages/Register'
import AdminDashboard        from './pages/admin/Dashboard'
import ManagePractitioners   from './pages/admin/ManagePractitioners'
import ManageSchedules       from './pages/admin/ManageSchedules'
import ViewBookings          from './pages/admin/ViewBookings'
import { useState } from 'react'
import { useToast } from './hooks/useToast'

function Guard({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'100vh' }}><div className="spinner" /></div>
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  const { toasts, toast } = useToast()

  return (
    <BrowserRouter>
      <AuthProvider>
        <BookingProvider>
          <Navbar onToast={toast} />
          <ToastContainer toasts={toasts} />
          <Routes>
            <Route path="/"           element={<Home />} />
            <Route path="/salons"     element={<SalonList onToast={toast} />} />
            <Route path="/salons/:id" element={<SalonDetail onToast={toast} />} />
            <Route path="/login"      element={<Login />} />
            <Route path="/register"   element={<Register />} />
            <Route path="/book/:practitionerId" element={<Guard><BookingPage onToast={toast} /></Guard>} />
            <Route path="/confirmation/:id"     element={<Guard><Confirmation onToast={toast} /></Guard>} />
            <Route path="/my-bookings"          element={<Guard><MyBookings onToast={toast} /></Guard>} />
            <Route path="/admin"                element={<Guard roles={['admin']}><AdminDashboard /></Guard>} />
            <Route path="/admin/practitioners"  element={<Guard roles={['admin']}><ManagePractitioners onToast={toast} /></Guard>} />
            <Route path="/admin/schedules"      element={<Guard roles={['admin']}><ManageSchedules onToast={toast} /></Guard>} />
            <Route path="/admin/bookings"       element={<Guard roles={['admin']}><ViewBookings /></Guard>} />
          </Routes>
        </BookingProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
