import { cva } from 'class-variance-authority'

/** Every size is at least 44px high so it is easy to tap. */
export const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center rounded-md px-4 font-semibold disabled:opacity-60',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:opacity-90',
        outline: 'border bg-card text-card-foreground hover:bg-muted',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)
