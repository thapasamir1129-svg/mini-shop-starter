export type Variant = {
  id: string
  /** The colour or cover the buyer sees. */
  label: string
  stock: number
  active: boolean
}

export type Product = {
  id: string
  name: string
  description: string
  /** Whole paisa: 100 paisa = NPR 1. */
  pricePaisa: number
  active: boolean
  /** What the buyer is choosing. Missing when there is only one kind. */
  choiceName?: string
  variants: Variant[]
}

// A local list for milestone 1. Milestone 4 moves it to Supabase.
// TODO: SAMPLE DATA. Replace every stock number and the "Colour 1" and
// "Colour 2" names with real ones, and add photos and fuller descriptions.
export const products: Product[] = [
  {
    id: 'dhaka-tote-bag',
    name: 'Dhaka fabric tote bag',
    description: 'A tote bag made with Dhaka fabric. Pick one of 2 colours.',
    pricePaisa: 85000,
    active: true,
    choiceName: 'Colour',
    variants: [
      { id: 'dhaka-tote-bag-1', label: 'Colour 1', stock: 5, active: true },
      { id: 'dhaka-tote-bag-2', label: 'Colour 2', stock: 0, active: true },
    ],
  },
  {
    id: 'felt-coasters',
    name: 'Handmade felt coasters, set of 4',
    description: 'Four handmade felt coasters, sold as one set.',
    pricePaisa: 45000,
    active: true,
    variants: [{ id: 'felt-coasters-standard', label: 'Standard', stock: 8, active: true }],
  },
  {
    id: 'lokta-notebook',
    name: 'Lokta paper notebook',
    description: 'A notebook made with lokta paper. Pick a plain or printed cover.',
    pricePaisa: 35000,
    active: true,
    choiceName: 'Cover',
    variants: [
      { id: 'lokta-notebook-plain', label: 'Plain', stock: 6, active: true },
      { id: 'lokta-notebook-printed', label: 'Printed', stock: 2, active: true },
    ],
  },
]

export function activeVariants(product: Product) {
  return product.variants.filter((variant) => variant.active)
}

export function totalStock(product: Product) {
  return activeVariants(product).reduce((sum, variant) => sum + variant.stock, 0)
}
