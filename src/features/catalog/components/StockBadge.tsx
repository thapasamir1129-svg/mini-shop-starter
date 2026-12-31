import { Badge } from '@/components/ui/badge'

/** Says the stock in words, so colour is never the only clue. */
export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge variant="destructive">Sold out</Badge>
  return <Badge>{stock <= 3 ? `Only ${stock} left` : 'In stock'}</Badge>
}
