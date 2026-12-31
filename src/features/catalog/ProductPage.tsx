import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { buttonVariants } from '@/components/ui/button-variants'
import { Card } from '@/components/ui/card'
import { usePageTitle } from '@/lib/usePageTitle'
import { NotFoundPage } from '../../NotFoundPage'
import { PriceTag } from './components/PriceTag'
import { ProductPhoto } from './components/ProductPhoto'
import { StockBadge } from './components/StockBadge'
import { VariantPicker } from './components/VariantPicker'
import { activeVariants, type Product } from './products'

export function ProductPage({ products }: { products: Product[] }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === id && item.active)

  if (!product) return <NotFoundPage />
  // The key starts each product with a fresh choice.
  return <ProductDetails key={product.id} product={product} />
}

function ProductDetails({ product }: { product: Product }) {
  usePageTitle(product.name)
  const variants = activeVariants(product)
  const [selectedId, setSelectedId] = useState(variants.find((variant) => variant.stock > 0)?.id)
  const selected = variants.find((variant) => variant.id === selectedId)

  return (
    <>
      <Link to="/" className={buttonVariants({ variant: 'outline' })}>
        Back to shop
      </Link>
      <article className="mt-4 grid gap-6 md:grid-cols-2">
        <Card className="self-start">
          <ProductPhoto photo={(selected ?? variants[0])?.photo} />
        </Card>
        <div className="grid content-start gap-4">
          <h1 className="text-2xl">{product.name}</h1>
          <PriceTag paisa={product.pricePaisa} />
          <p>{product.description}</p>
          {product.choiceName && (
            <VariantPicker
              name={product.choiceName}
              variants={variants}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}
          <div aria-live="polite">
            <StockBadge stock={selected?.stock ?? 0} />
          </div>
        </div>
      </article>
    </>
  )
}
