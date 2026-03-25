'use client'

import ProductCardFull from './ProductCardFull'
import type { Product } from '@/types'

interface Props {
  products: Product[]
  isLoading?: boolean
}

export default function TrendingSectionClient({ products, isLoading = false }: Props) {
  if (isLoading) {
    return (
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-xl font-bold text-slate-900">Trending Now</h2>
          <span className="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-medium">
            Loading…
          </span>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          This section is fetching client-side. Open Network tab: you will see a{' '}
          <code>/api/trending</code> request fire after the page JS loads.
        </p>
        {/* This loading spinner is what appears in view-source — the SEO gap */}
        <div className="flex items-center justify-center h-40 bg-white rounded-xl border border-slate-200">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-sm text-slate-400">Fetching trending products…</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-xl font-bold text-slate-900">Trending Now</h2>
        <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
          Client Fetched
        </span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCardFull key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
