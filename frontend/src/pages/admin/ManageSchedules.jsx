import { useState, useEffect } from 'react'
import api from '../../services/api'
import Spinner from '../../components/common/Spinner'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']

export default function ManageSchedules() {
  const [templates, setTemplates] = useState([])
  const [loading,   setLoading]   = useState(true)
  const [form, setForm] = useState({
    day_of_week: 0, start_time: '09:00', end_time: '18:00',
    lunch_start: '13:00', lunch_end: '14:00', is_off_day: false,
  })

  useEffect(() => {
    api.get('/practitioners/availability/')
      .then(res => setTemplates(res.data.results || res.data))
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    await api.post('/practitioners/availability/', form)
    const res = await api.get('/practitioners/availability/')
    setTemplates(res.data.results || res.data)
  }

  if (loading) return <Spinner />

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Manage Schedules</h1>

      <div className="card mb-8">
        <h2 className="font-semibold mb-4">Add Availability Template</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="text-sm text-gray-600 block mb-1">Day</label>
            <select className="input" value={form.day_of_week}
              onChange={e => setForm(p => ({ ...p, day_of_week: parseInt(e.target.value) }))}>
              {DAYS.map((d, i) => <option key={i} value={i}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Start Time</label>
            <input type="time" className="input" value={form.start_time}
              onChange={e => setForm(p => ({ ...p, start_time: e.target.value }))} />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">End Time</label>
            <input type="time" className="input" value={form.end_time}
              onChange={e => setForm(p => ({ ...p, end_time: e.target.value }))} />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Lunch Start</label>
            <input type="time" className="input" value={form.lunch_start}
              onChange={e => setForm(p => ({ ...p, lunch_start: e.target.value }))} />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Lunch End</label>
            <input type="time" className="input" value={form.lunch_end}
              onChange={e => setForm(p => ({ ...p, lunch_end: e.target.value }))} />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" checked={form.is_off_day}
                onChange={e => setForm(p => ({ ...p, is_off_day: e.target.checked }))} />
              Off Day
            </label>
          </div>
        </div>
        <button onClick={handleSave} className="btn-primary mt-4">Save Template</button>
      </div>

      <div className="space-y-3">
        {templates.map(t => (
          <div key={t.id} className="card flex items-center justify-between">
            <div>
              <p className="font-medium">{DAYS[t.day_of_week]}</p>
              {!t.is_off_day ? (
                <p className="text-sm text-gray-500">
                  {t.start_time} – {t.end_time}
                  {t.lunch_start && ` · Lunch ${t.lunch_start}–${t.lunch_end}`}
                </p>
              ) : (
                <p className="text-sm text-red-500">Off Day</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}