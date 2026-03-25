'use client'

import { useState } from 'react'
import ProductCard from './ProductCard'
import type { Product } from '@/types'
import type { ComponentType } from 'react'

type SortOrder = 'default' | 'price-asc' | 'price-desc'

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price ↑' },
  { value: 'price-desc', label: 'Price ↓' },
]

interface Props {
  products: Product[]
  CardComponent?: ComponentType<{ product: Product }>
}

export default function FilterBar({ products, CardComponent = ProductCard }: Props) {
  // Derive categories dynamically so this works with any product dataset
  const availableCategories = [...new Set(products.map((p) => p.category))].sort()

  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState<SortOrder>('default')

  const filtered = products
    .filter((p) => category === 'all' || p.category === category)
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return 0
    })

  return (
    <div>
      {/* Filter + sort controls */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <div className="flex gap-1 flex-wrap">
          {['all', ...availableCategories].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-1">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSort(opt.value)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                sort === opt.value
                  ? 'bg-slate-800 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((product) => (
          <CardComponent key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
