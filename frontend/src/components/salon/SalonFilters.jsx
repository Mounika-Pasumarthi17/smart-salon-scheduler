export default function SalonFilters({ filters, onChange }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <input
        type="text"
        placeholder="Search salons..."
        className="input w-64"
        value={filters.search || ''}
        onChange={e => onChange({ ...filters, search: e.target.value })}
      />
      <select
        className="input w-40"
        value={filters.ordering || '-rating'}
        onChange={e => onChange({ ...filters, ordering: e.target.value })}
      >
        <option value="-rating">Top Rated</option>
        <option value="name">Name A-Z</option>
        <option value="-created_at">Newest</option>
      </select>
    </div>
  )
}