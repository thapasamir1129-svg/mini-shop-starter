import type { Variant } from '../products'

type Props = {
  name: string
  variants: Variant[]
  selectedId?: string
  onSelect: (id: string) => void
}

export function VariantPicker({ name, variants, selectedId, onSelect }: Props) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{name}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {variants.map((variant) => {
          const soldOut = variant.stock <= 0
          return (
            <label
              key={variant.id}
              className="flex min-h-12 cursor-pointer items-center gap-2 rounded-md border bg-card px-4 has-checked:border-primary has-checked:bg-muted has-disabled:cursor-not-allowed has-disabled:border-dashed has-disabled:text-muted-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name="variant"
                value={variant.id}
                checked={variant.id === selectedId}
                disabled={soldOut}
                onChange={() => onSelect(variant.id)}
                className="size-5 accent-primary outline-none"
              />
              {variant.label}
              {soldOut && ' (sold out)'}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
