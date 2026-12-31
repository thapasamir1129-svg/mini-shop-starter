import { supabase } from '@/lib/supabase'
import type { Product } from './products'

/** Reads the visible products and their choices from Supabase. */
export async function loadProducts(): Promise<Product[]> {
  if (!supabase) throw new Error('Add the two VITE_SUPABASE values to .env.local')

  const { data, error } = await supabase
    .from('products')
    .select(
      'id, slug, name, description, price_paisa, choice_name, product_variants(id, label, stock, image_path, image_alt)',
    )
    .eq('active', true)
    .eq('product_variants.active', true)
    .order('sort_order')
    .order('sort_order', { referencedTable: 'product_variants' })
    // Show the error message straight away. The buyer can press Try again.
    .retry(false)
    .abortSignal(AbortSignal.timeout(10_000))

  if (error) throw error

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    pricePaisa: row.price_paisa,
    choiceName: row.choice_name ?? undefined,
    variants: row.product_variants.map((variant) => ({
      id: variant.id,
      label: variant.label,
      stock: variant.stock,
      photo: variant.image_path ? { src: variant.image_path, alt: variant.image_alt ?? '' } : undefined,
    })),
  }))
}
