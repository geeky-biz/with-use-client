'use client'

import { useState, useEffect } from 'react'
import FilterBar from '@/components/FilterBar'
import ProductCardFull from '@/components/ProductCardFull'
import TrendingSectionClient from '@/components/TrendingSectionClient'
import type { Product } from '@/types'

export default function ClientEffectPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [trending, setTrending] = useState<Product[]>([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [trendingLoading, setTrendingLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((data: Product[]) => {
        setProducts(data)
        setProductsLoading(false)
      })

    fetch('/api/trending')
      .then((r) => r.json())
      .then((data: Product[]) => {
        setTrending(data)
        setTrendingLoading(false)
      })
  }, [])

  return (
    <div>
      <div className={`bg-gradient-to-r from-amber-400 to-amber-100 text-white px-6 py-10`}>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Our Products</h1>
      </div>
    </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-12">
        <section>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-xl font-bold text-slate-900">All Products</h2>
            {productsLoading && (
              <span className="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-mono">
                fetching…
              </span>
            )}
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
                  <div className="bg-slate-100 rounded-lg h-32 mb-3 animate-pulse" />
                  <div className="h-4 bg-slate-100 rounded mb-2 animate-pulse" />
                  <div className="h-6 bg-slate-100 rounded w-16 mb-3 animate-pulse" />
                  <div className="h-8 bg-slate-100 rounded animate-pulse" />
                </div>
              ))}
            </div>
          ) : (
            <FilterBar products={products} CardComponent={ProductCardFull} />
          )}
        </section>

        <section>
          <TrendingSectionClient products={trending} isLoading={trendingLoading} />
        </section>
      </div>

    </div>
  )
}
