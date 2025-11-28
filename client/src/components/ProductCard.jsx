import React from 'react'

export default function ProductCard({ p }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img src={p.image} alt={p.title} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-3 font-semibold">{p.title}</h3>
      <p className="text-sm text-gray-600 mt-1">{p.description}</p>
      <div className="mt-auto flex items-center justify-between">
        <div className="text-lg font-bold">₹{p.price}</div>
        <div className="text-xs text-gray-500">{p.category}</div>
      </div>
    </div>
  )
}
