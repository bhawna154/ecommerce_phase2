import React from 'react'

export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null
  const pages = []
  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)
  for (let i = start; i <= end; i++) pages.push(i)

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 border rounded">Prev</button>
      {start > 1 && <span className="px-2">...</span>}
      {pages.map(pn => (
        <button key={pn} onClick={() => setPage(pn)} className={`px-3 py-1 border rounded ${pn===page? 'bg-gray-200': ''}`}>{pn}</button>
      ))}
      {end < totalPages && <span className="px-2">...</span>}
      <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1 border rounded">Next</button>
    </div>
  )
}
