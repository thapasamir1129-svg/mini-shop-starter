export type Photo = {
  src: string
  /** Describes the photo for people who cannot see it. */
  alt: string
}

export type Variant = {
  id: string
  /** The colour or cover the buyer sees. */
  label: string
  stock: number
  photo?: Photo
}

export type Product = {
  id: string
  /** The name used in the page link. */
  slug: string
  name: string
  description: string
  /** Whole paisa: 100 paisa = NPR 1. */
  pricePaisa: number
  /** What the buyer is choosing. Missing when there is only one kind. */
  choiceName?: string
  variants: Variant[]
}

export function totalStock(product: Product) {
  return product.variants.reduce((sum, variant) => sum + variant.stock, 0)
}
