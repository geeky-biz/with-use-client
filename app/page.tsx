import { fetchProducts, fetchTrending } from '@/lib/fakeFetch'
import ClientPage from '@/app/ClientPage'

export default async function Page() {
  const [products, trending] = await Promise.all([fetchProducts(), fetchTrending()])
  return <ClientPage products={products} trending={trending} />
}
