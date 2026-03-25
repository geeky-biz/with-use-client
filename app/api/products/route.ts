import { NextResponse } from 'next/server'
import productsRaw from '@/data/products.json'
import type { Product } from '@/types'

// Artificial delay mirrors the server-side fakeFetch.
// Used by the client-effect page so the fetch appears in the Network tab.
const DELAY_MS = 300

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  // Unwrap dummyjson format: {"products": [...]}
  const products = (productsRaw as { products: Product[] }).products
  return NextResponse.json(products)
}
