'use client'

import FilterBar from '@/components/FilterBar'
import ProductCardFull from '@/components/ProductCardFull'
import TrendingSectionClient from '@/components/TrendingSectionClient'
import type { Product } from '@/types'

interface Props {
  products: Product[]
  trending: Product[]
}

export default function ClientPage({ products, trending }: Props) {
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
          </div>
          <FilterBar products={products} CardComponent={ProductCardFull} />
        </section>

        <section>
          {/* Data is SSR'd (passed as props) — same as pure-server for HTML output */}
          <TrendingSectionClient products={trending} />
        </section>
      </div>

    </div>
  )
}
