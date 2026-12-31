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
  active: boolean
  photo: Photo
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
// This is a practice shop, so the stock numbers and colours are demo data.
// The photos show similar items. See photoCredits.ts for who took them.
export const products: Product[] = [
  {
    id: 'dhaka-tote-bag',
    name: 'Dhaka fabric tote bag',
    description: 'A tote bag made with Dhaka fabric. Pick one of 2 colours.',
    pricePaisa: 85000,
    active: true,
    choiceName: 'Colour',
    variants: [
      {
        id: 'dhaka-tote-bag-orange',
        label: 'Orange',
        stock: 5,
        active: true,
        photo: { src: '/products/tote-orange.webp', alt: 'Orange patterned fabric bag with short round handles' },
      },
      {
        id: 'dhaka-tote-bag-red',
        label: 'Red',
        stock: 0,
        active: true,
        photo: { src: '/products/tote-red.webp', alt: 'Red striped fabric bag lying on paving stones' },
      },
    ],
  },
  {
    id: 'felt-coasters',
    name: 'Handmade felt coasters, set of 4',
    description: 'Four handmade felt coasters, sold as one set.',
    pricePaisa: 45000,
    active: true,
    variants: [
      {
        id: 'felt-coasters-standard',
        label: 'Standard',
        stock: 8,
        active: true,
        photo: { src: '/products/coasters.webp', alt: 'Handmade round coasters beside a cup of coffee and an open book' },
      },
    ],
  },
  {
    id: 'lokta-notebook',
    name: 'Lokta paper notebook',
    description: 'A notebook made with lokta paper. Pick a plain or printed cover.',
    pricePaisa: 35000,
    active: true,
    choiceName: 'Cover',
    variants: [
      {
        id: 'lokta-notebook-plain',
        label: 'Plain',
        stock: 6,
        active: true,
        photo: { src: '/products/notebook-plain.webp', alt: 'Closed notebook with a plain black cover' },
      },
      {
        id: 'lokta-notebook-printed',
        label: 'Printed',
        stock: 2,
        active: true,
        photo: { src: '/products/notebook-printed.webp', alt: 'Closed notebook with a blue and purple patterned cover' },
      },
    ],
  },
]

export function activeVariants(product: Product) {
  return product.variants.filter((variant) => variant.active)
}

export function totalStock(product: Product) {
  return activeVariants(product).reduce((sum, variant) => sum + variant.stock, 0)
}
