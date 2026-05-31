import { useState, useEffect } from 'react'
import api from '../../services/api'
import Spinner from '../../components/common/Spinner'
import { formatDateTime } from '../../utils/dateUtils'

const STATUS_COLORS = {
  confirmed: 'bg-green-100 text-green-700',
  held:      'bg-yellow-100 text-yellow-700',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-blue-100 text-blue-700',
}

export default function ViewBookings() {
  const [bookings, setBookings] = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    api.get('/bookings/my/')
      .then(res => setBookings(res.data.results || res.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">All Bookings</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-500">
              <th className="pb-3 pr-4">#</th>
              <th className="pb-3 pr-4">Customer</th>
              <th className="pb-3 pr-4">Practitioner</th>
              <th className="pb-3 pr-4">Service</th>
              <th className="pb-3 pr-4">Time</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 pr-4 text-gray-400">{b.id}</td>
                <td className="py-3 pr-4 font-medium">{b.customer_name}</td>
                <td className="py-3 pr-4">{b.practitioner_name}</td>
                <td className="py-3 pr-4 text-gray-500">{b.service_name || '—'}</td>
                <td className="py-3 pr-4 text-gray-500">{formatDateTime(b.slot_start)}</td>
                <td className="py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[b.status] || 'bg-gray-100 text-gray-500'}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!bookings.length && <p className="text-center text-gray-500 py-8">No bookings found.</p>}
      </div>
    </div>
  )
}