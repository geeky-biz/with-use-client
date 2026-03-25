'use client'

import LinearProgress from '@mui/material/LinearProgress'

export default function StockBarLeaf({ stock }: { stock: number }) {
  const pct = Math.min(stock, 100)
  const color: 'error' | 'warning' | 'success' =
    stock <= 10 ? 'error' : stock <= 40 ? 'warning' : 'success'

  return (
    <LinearProgress
      variant="determinate"
      value={pct}
      color={color}
      sx={{ borderRadius: 4, height: 6 }}
    />
  )
}
