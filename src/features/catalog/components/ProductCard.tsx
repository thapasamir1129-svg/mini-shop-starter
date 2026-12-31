import { Link } from 'react-router'
import { Card, CardContent } from '@/components/ui/card'
import { activeVariants, totalStock, type Product } from '../products'
import { PriceTag } from './PriceTag'
import { ProductPhoto } from './ProductPhoto'
import { StockBadge } from './StockBadge'

export function ProductCard({ product }: { product: Product }) {
  const variants = activeVariants(product)
  const labels = variants.map((variant) => variant.label)
  const shown = variants.find((variant) => variant.stock > 0) ?? variants[0]

  return (
    <Link to={`/products/${product.id}`} className="block h-full rounded-lg">
      <Card className="flex h-full flex-col hover:border-primary">
        <ProductPhoto photo={shown?.photo} />
        <CardContent className="flex grow flex-col">
          <h2 className="text-xl">{product.name}</h2>
          {product.choiceName && (
            <p className="text-muted-foreground">
              {product.choiceName}: {labels.join(' or ')}
            </p>
          )}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
            <PriceTag paisa={product.pricePaisa} />
            <StockBadge stock={totalStock(product)} />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
