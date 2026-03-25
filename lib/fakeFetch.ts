// Server-side fake fetch: imports bundled JSON + artificial 300ms delay.
// On server components, this data never reaches the client bundle.
// For client-side fetching, use the /api/* routes instead (shows in Network tab).

// products.json uses dummyjson wrapped format: {"products": [...], "total": N, ...}
import productsRaw from '@/data/products.json'
import trendingData from '@/data/trending.json'
import type { Product } from '@/types'

const DELAY_MS = 300

const productsData = (productsRaw as { products: Product[] }).products

export async function fetchProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  return productsData
}

export async function fetchTrending(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  return trendingData as Product[]
}
