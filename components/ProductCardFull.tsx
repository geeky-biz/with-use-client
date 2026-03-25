import ProductImageCarouselClient from './ProductImageCarouselClient'
import ProductMetaClient from './ProductMetaClient'
import AddToCartButton from './AddToCartButton'
import type { Product } from '@/types'

export default function ProductCardFull({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-2">
      <ProductImageCarouselClient images={product.images} title={product.title} />

      <div>
        <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
          {product.category}
        </span>
      </div>

      <h3 className="font-semibold text-slate-900 text-sm leading-tight line-clamp-2">
        {product.title}
      </h3>
      {product.brand && <p className="text-xs text-slate-400">{product.brand}</p>}

      <ProductMetaClient product={product} />

      <AddToCartButton productId={product.id} />
    </div>
  )
}
