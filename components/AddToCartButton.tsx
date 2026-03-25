'use client'

import { useState } from 'react'

export default function AddToCartButton({ productId }: { productId: number }) {
  const [added, setAdded] = useState(false)

  return (
    <button
      onClick={() => {
        setAdded(true)
        setTimeout(() => setAdded(false), 1500)
      }}
      className={`w-full mt-3 py-1.5 px-3 rounded-md text-sm font-medium transition-colors ${
        added
          ? 'bg-emerald-100 text-emerald-700'
          : 'bg-indigo-600 text-white hover:bg-indigo-700'
      }`}
    >
      {added ? '✓ Added' : 'Add to Cart'}
    </button>
  )
}
