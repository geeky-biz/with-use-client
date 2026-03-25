'use client'

import StarRatingLeaf from './ui/StarRatingLeaf'
import StockBarLeaf from './ui/StockBarLeaf'
import TagChipsLeaf from './ui/TagChipsLeaf'
import type { Product } from '@/types'

function StaticStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-2">
      <StarRatingLeaf rating={rating} />
      <span className="text-xs text-slate-500">{rating.toFixed(1)}</span>
    </div>
  )
}

function StaticStockBar({ stock, status }: { stock: number; status: string }) {
  const isLow = stock <= 10
  const isMid = stock > 10 && stock <= 40
  const labelColor = isLow ? 'text-rose-600' : isMid ? 'text-amber-600' : 'text-emerald-600'

  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className={`font-medium ${labelColor}`}>{status}</span>
        <span className="text-slate-400">{stock} in stock</span>
      </div>
      <StockBarLeaf stock={stock} />
    </div>
  )
}

export default function ProductMeta({ product }: { product: Product }) {
  const discounted =
    product.discountPercentage > 0
      ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
      : null

  return (
    <div className="space-y-2.5 mt-auto">
      <div className="flex items-baseline gap-2">
        <span className="text-lg font-bold text-slate-900">
          ${discounted ?? product.price.toFixed(2)}
        </span>
        {discounted && (
          <>
            <span className="text-sm text-slate-400 line-through">${product.price.toFixed(2)}</span>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium">
              -{Math.round(product.discountPercentage)}%
            </span>
          </>
        )}
      </div>

      <StaticStars rating={product.rating} />

      <StaticStockBar stock={product.stock} status={product.availabilityStatus} />

      <TagChipsLeaf tags={product.tags} />
    </div>
  )
}
