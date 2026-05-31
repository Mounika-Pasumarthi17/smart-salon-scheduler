import { useState, useEffect } from 'react'
import api from '../../services/api'
import Spinner from '../../components/common/Spinner'

export default function ManagePractitioners() {
  const [practitioners, setPractitioners] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/practitioners/')
      .then(res => setPractitioners(res.data.results || res.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Manage Practitioners</h1>
      <div className="space-y-4">
        {practitioners.map(p => (
          <div key={p.id} className="card flex items-center justify-between">
            <div>
              <p className="font-semibold">{p.user?.full_name}</p>
              <p className="text-sm text-gray-500">{p.salon_name}</p>
              <div className="flex gap-1 mt-1 flex-wrap">
                {p.specialties?.map(s => (
                  <span key={s} className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">★</span>
              <span className="text-sm font-medium">{parseFloat(p.rating).toFixed(1)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${p.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {p.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        ))}
        {!practitioners.length && <p className="text-center text-gray-500 py-12">No practitioners found.</p>}
      </div>
    </div>
  )
}