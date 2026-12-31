import { useOutletContext } from 'react-router'
import type { Product } from './products'

/** The products that CatalogLoader read from Supabase. */
export function useProducts() {
  return useOutletContext<Product[]>()
}
