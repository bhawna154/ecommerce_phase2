import React, { useEffect, useState } from 'react'
import { fetchCategories } from '../services/api'

export default function Filters({ filters, setFilters }) {
  const [categories, setCategories] = useState(['all'])

  useEffect(() => {
    let mounted = true
    fetchCategories().then(list => {
      if (mounted && list) setCategories(['all', ...list])
    }).catch(()=>{})
    return () => (mounted = false)
  }, [])

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <select className="p-2 border rounded" value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value, page:1 }))}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <input type="number" placeholder="Min price" value={filters.priceMin ?? ''} onChange={e => setFilters(f=>({ ...f, priceMin: e.target.value ? Number(e.target.value) : undefined, page:1 }))} className="p-2 border rounded" />

        <input type="number" placeholder="Max price" value={filters.priceMax ?? ''} onChange={e => setFilters(f=>({ ...f, priceMax: e.target.value ? Number(e.target.value) : undefined, page:1 }))} className="p-2 border rounded" />

        <input type="text" placeholder="Search" value={filters.q ?? ''} onChange={e=>setFilters(f=>({...f, q:e.target.value, page:1}))} className="p-2 border rounded" />
      </div>
    </div>
  )
}
