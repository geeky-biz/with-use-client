'use client'

import { useState } from 'react'
import ReactStars from '@stack-pulse/react-star-rating'
import LinearProgress from '@mui/material/LinearProgress'
import { Chip, Stack } from '@mui/material'
import type { Product } from '@/types'

function InteractiveStars({ rating }: { rating: number }) {
  const [value, setValue] = useState(rating)

  return (
    <div className="flex items-center gap-2">
      <ReactStars
        value={value}
        onChange={setValue}
        isHalf
        size={20}
        activeColor="#f59e0b"
        color="#e2e8f0"
      />
      <span className="text-xs text-slate-500">{value.toFixed(1)}</span>
    </div>
  )
}

// MUI LinearProgress — color-coded by stock level
function AnimatedStockBar({ stock, status }: { stock: number; status: string }) {
  const pct = Math.min(stock, 100)
  const isLow = stock <= 10
  const isMid = stock > 10 && stock <= 40
  const color: 'error' | 'warning' | 'success' = isLow ? 'error' : isMid ? 'warning' : 'success'
  const labelColor = isLow ? 'text-rose-600' : isMid ? 'text-amber-600' : 'text-emerald-600'

  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className={`font-medium ${labelColor}`}>{status}</span>
        <span className="text-slate-400">{stock} in stock</span>
      </div>
      <LinearProgress variant="determinate" value={pct} color={color} sx={{ borderRadius: 4, height: 6 }} />
    </div>
  )
}

// MUI Chip — clickable tags with filled/outlined toggle
function SelectableTags({ tags }: { tags: string[] }) {
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const toggle = (tag: string) =>
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(tag) ? next.delete(tag) : next.add(tag)
      return next
    })

  return (
    <Stack direction="row" flexWrap="wrap" gap={0.5}>
      {tags.map((tag) => (
        <Chip
          key={tag}
          label={tag}
          size="small"
          onClick={() => toggle(tag)}
          variant={selected.has(tag) ? 'filled' : 'outlined'}
          color={selected.has(tag) ? 'primary' : 'default'}
        />
      ))}
    </Stack>
  )
}

// Price display — click the discount badge to toggle original vs. discounted
function InteractivePrice({ price, discountPercentage }: { price: number; discountPercentage: number }) {
  const [showOriginal, setShowOriginal] = useState(false)
  const discounted = discountPercentage > 0 ? price * (1 - discountPercentage / 100) : null

  return (
    <div className="flex items-baseline gap-2">
      <span className="text-lg font-bold text-slate-900">
        ${showOriginal || !discounted ? price.toFixed(2) : discounted.toFixed(2)}
      </span>
      {discounted && (
        <>
          {!showOriginal && (
            <span className="text-sm text-slate-400 line-through">${price.toFixed(2)}</span>
          )}
          <button
            onClick={() => setShowOriginal((v) => !v)}
            className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium hover:bg-emerald-200 transition-colors"
          >
            {showOriginal ? 'show deal' : `-${Math.round(discountPercentage)}%`}
          </button>
        </>
      )}
    </div>
  )
}

export default function ProductMetaClient({ product }: { product: Product }) {
  return (
    <div className="space-y-2.5 mt-auto">
      <InteractivePrice price={product.price} discountPercentage={product.discountPercentage} />
      <InteractiveStars rating={product.rating} />
      <AnimatedStockBar stock={product.stock} status={product.availabilityStatus} />
      <SelectableTags tags={product.tags} />
    </div>
  )
}
