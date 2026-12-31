const rupees = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function PriceTag({ paisa }: { paisa: number }) {
  return <p className="text-xl font-bold">NPR {rupees.format(paisa / 100)}</p>
}
