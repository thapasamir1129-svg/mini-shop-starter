import { usePageTitle } from '@/lib/usePageTitle'
import { ProductCard } from './components/ProductCard'
import { useProducts } from './useProducts'

export function CatalogPage() {
  usePageTitle()
  const products = useProducts()

  return (
    <>
      <h1 className="mb-4 text-2xl">Our products</h1>
      {products.length === 0 ? (
        <p>No products to show right now. Please check back soon.</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
