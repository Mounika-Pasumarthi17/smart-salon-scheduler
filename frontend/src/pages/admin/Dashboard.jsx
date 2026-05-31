import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import Spinner from '../../components/common/Spinner'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    Promise.all([
      api.get('/salons/'),
      api.get('/practitioners/'),
      api.get('/bookings/my/'),
    ]).then(([salons, practitioners, bookings]) => {
      setStats({
        salons:        (salons.data.results || salons.data).length,
        practitioners: (practitioners.data.results || practitioners.data).length,
        bookings:      (bookings.data.results || bookings.data).length,
      })
    })
  }, [])

  const links = [
    { to: '/admin/practitioners', label: 'Manage Practitioners', icon: '💇' },
    { to: '/admin/schedules',     label: 'Manage Schedules',     icon: '📅' },
    { to: '/admin/bookings',      label: 'View All Bookings',    icon: '📋' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-8">Admin Dashboard</h1>

      {stats ? (
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Salons',        value: stats.salons },
            { label: 'Practitioners', value: stats.practitioners },
            { label: 'Bookings',      value: stats.bookings },
          ].map(s => (
            <div key={s.label} className="card text-center">
              <p className="text-3xl font-bold text-purple-600">{s.value}</p>
              <p className="text-gray-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      ) : <Spinner />}

      <div className="grid sm:grid-cols-3 gap-4">
        {links.map(l => (
          <Link key={l.to} to={l.to} className="card hover:shadow-md transition-shadow text-center">
            <div className="text-3xl mb-2">{l.icon}</div>
            <p className="font-medium text-gray-800">{l.label}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}