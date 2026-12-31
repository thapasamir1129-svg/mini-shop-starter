import { useEffect, useState } from 'react'
import { Outlet } from 'react-router'
import { buttonVariants } from '@/components/ui/button-variants'
import { loadProducts } from './loadProducts'
import type { Product } from './products'

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; products: Product[] }

/** Loads the products once, then shows the product grid or a product page. */
export function CatalogLoader() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    let ignore = false
    loadProducts().then(
      (products) => {
        if (!ignore) setState({ status: 'ready', products })
      },
      (error: unknown) => {
        console.error('Could not load products', error)
        if (!ignore) setState({ status: 'error' })
      },
    )
    return () => {
      ignore = true
    }
  }, [attempt])

  if (state.status === 'loading') {
    return <p role="status">Loading products…</p>
  }

  if (state.status === 'error') {
    return (
      <div role="alert" className="grid justify-items-start gap-4">
        <h1 className="text-2xl">We could not load the products</h1>
        <p>Check your internet connection, then try again.</p>
        <button
          type="button"
          className={buttonVariants()}
          onClick={() => {
            setState({ status: 'loading' })
            setAttempt(attempt + 1)
          }}
        >
          Try again
        </button>
      </div>
    )
  }

  return <Outlet context={state.products} />
}
